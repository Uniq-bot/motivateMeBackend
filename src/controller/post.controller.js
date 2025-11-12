import Post from "../models/post.model.js";

export const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content)
      return res
        .status(400)
        .json({ message: "Title and content are required" });

    const newPost = await Post.create({
      postBy: req.user._id,
      title: title,
      content: content,
    });
    res.status(201).json({
      success: true,
      message: "Post created successfully!",
      post: newPost,
    });
  } catch (error) {
    console.log("Cannot create error because: ", error);
    res.status(400).json({
      success: false,
      message: "Post was not created because of error",
    });
  }
};

export const likePost = async (req, res) => {
  try {
    const postId = req.params.id; // use 'id', not 'postId'
    const userId = req.user._id;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const alreadyLiked = post.likes.some(
      (like) => like.user.toString() === userId.toString()
    );

    if (alreadyLiked) {
      // Unlike
      post.likes = post.likes.filter(
        (like) => like.user.toString() !== userId.toString()
      );
    } else {
      // Add new like
      post.likes.push({ user: userId });
    }

    await post.save();
    const updatedPost = await post.populate("postBy", "username email");

    res.status(200).json({
      success: true,
      message: alreadyLiked ? "Post unliked" : "Post liked",
      post: updatedPost,
    });
  } catch (error) {
    console.error("Error liking post:", error);
    res.status(500).json({ message: "Server error while liking post" });
  }
};

export const commentPost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Comment content is required" });
    }

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Add comment
    post.comments.push({
      user: userId,
      content,
    });

    await post.save();

    // Populate postBy and comment.user
    const populatePost = await post.populate([
      { path: "postBy", select: "username email" },
      { path: "comments.user", select: "username email" },
    ]);

    res.status(201).json({
      success: true,
      message: "Comment added",
      post: populatePost,
    });
  } catch (error) {
    console.error("Error commenting on post:", error);
    res.status(500).json({ message: "Server error while adding comment" });
  }
};

export const fetchPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate(
       [
         { path: "postBy", select: "username email" },
        { path: "comments.user", select: "username email" },
        { path: "likes.user", select: "username email" }
       ]
      );
      
    res.status(200).json({
      success: true,
      posts,
    });
  } catch (error) {
    console.log("Error fetching posts:", error);
    res.status(500).json({ message: "Server error while fetching posts" });
  }
};
