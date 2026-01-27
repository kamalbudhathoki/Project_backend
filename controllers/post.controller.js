import Post from "../models/Post.model.js";
import fs from 'fs'


export const createPost = async (req, res) => {
  const { content } = req.body;

  try {
    // Check if image is provided (from checkFile middleware)
    if (!req.imagePath) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    const post = await Post.create({
      content,
      author: req.user.id,      // from auth middleware
      image: req.imagePath,     // from checkFile middleware
    });

    return res.status(201).json(post);

  } catch (error) {
    if (req.imagePath) {
      fs.unlink(`./uploads/${req.imagePath}`, () => {});
    }

    return res.status(500).json({
      message: error.message,
    });
  }
};



export const getPosts = async (req, res) => {
  const posts = await Post.find()
    .populate("author", "username")
    .sort({ createdAt: -1 });
  res.json(posts);
};




export const updatePost = async (req, res) => {
  const { content, title } = req.body;

  try {
    // 1. check if post exists
    const isExist = await Post.findById(req.params.id);
    if (!isExist) {
      // delete newly uploaded image if post not found
      if (req.imagePath) {
        fs.unlinkSync(`./uploads/${req.imagePath}`);
      }

      return res.status(404).json({
        status: "error",
        data: "Post not found",
      });
    }

    // 2. authorization check
    if (isExist.author.toString() !== req.user.id) {
      if (req.imagePath) {
        fs.unlinkSync(`./uploads/${req.imagePath}`);
      }

      return res.status(403).json({
        status: "error",
        data: "Forbidden",
      });
    }

    // 3. update text fields (partial update)
    if (content) isExist.content = content;
    if (title) isExist.title = title;

    await isExist.save();

    // 4. update image if provided
    if (req.imagePath) {
      // remove old image
      if (isExist.image) {
        fs.unlink(`./uploads/${isExist.image}`, (err) => {
          if (err) console.error("Old image delete error:", err);
        });
      }

      // set new image
      isExist.image = req.imagePath;
      await isExist.save();
    }

    return res.status(200).json({
      status: "success",
      data: "Post successfully updated",
      post: isExist,
    });

  } catch (err) {
    // cleanup uploaded image on error
    if (req.imagePath) {
      fs.unlink(`./uploads/${req.imagePath}`, () => {});
    }

    return res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};


export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  if (post.author.toString() !== req.user.id)
    return res.status(403).json({ message: "Forbidden" });

  fs.unlink(`./uploads/${post.image}`,async(err)=>{
  await post.deleteOne();
   res.json({ message: "Post deleted" });
  })


};




export const likePost = async (req, res) => {
  const { postId } = req.body;

  try {
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.user.id;

    if (post.likes.some((id) => id.toString() === userId)) {
      return res.status(400).json({ message: "Post already liked" });
    }

    post.likes.push(userId);
    await post.save();

    return res.status(200).json({
      message: "Post liked successfully",
      likesCount: post.likes.length,
      likes: post.likes,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const unlikePost = async (req, res) => {
  const { postId } = req.body;

  try {
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.user.id;

    const beforeCount = post.likes.length;
    post.likes = post.likes.filter((id) => id.toString() !== userId);

    if (beforeCount === post.likes.length) {
      return res.status(400).json({ message: "Post not liked yet" });
    }

    await post.save();

    return res.status(200).json({
      message: "Post unliked successfully",
      likesCount: post.likes.length,
      likes: post.likes,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const addComment = async (req, res) => {
  const { text } = req.body;

  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = {
      text,
      author: req.user.id,
      createdAt: new Date(),
    };

    post.comments.push(comment);
    await post.save();

    const newComment = post.comments[post.comments.length - 1];

    return res.status(201).json({
      message: "Comment added successfully",
      comment: newComment,
      commentsCount: post.comments.length,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const deleteComment = async (req, res) => {
  const { postId, commentId } = req.params;

  try {
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = post.comments.id(commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    const userId = req.user.id;

    if (
      comment.author.toString() !== userId &&
      post.author.toString() !== userId
    ) {
      return res.status(403).json({ message: "Forbidden" });
    }

   comment.deleteOne();
    await post.save();

    return res.status(200).json({
      message: "Comment deleted successfully",
      commentsCount: post.comments.length,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const searchPosts = async (req, res) => {
  try {
    const { q } = req.query;

    const posts = await Post.find({
      $or: [
        { content: { $regex: q, $options: "i" } },
        { title: { $regex: q, $options: "i" } }
      ]
    })
      .populate("author", "username profilePicture")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserPosts = async (req, res) => {
  try {
    const { userId } = req.params;

    const posts = await Post.find({ author: userId })
      .populate("author", "username profilePicture")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};