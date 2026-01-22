import Post from "../models/Post.model.js";
import fs from 'fs'


export const createPost = async (req, res) => {
  const { content } = req.body ?? {};

  try {
    // validation
    if (!content || !req.imagePath) {
      if (req.imagePath) {
        fs.unlinkSync(`./uploads/${req.imagePath}`);
      }
      return res.status(400).json({
        message: "Content and image is required",
      });
    }

    const post = await Post.create({
      content,
      author: req.user.id,      // from auth middleware
      image: req.imagePath,     // from multer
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

// export const updatePost = async (req, res) => {
//   const post = await Post.findById(req.params.id);
//   if (!post) return res.status(404).json({ message: "Post not found" });

//   if (post.author.toString() !== req.user.id)
//     return res.status(403).json({ message: "Forbidden" });

//   post.content = req.body.content;
//   await post.save();
//   res.json(post);
// };


export const updatePost = async (req, res) => {
  const { content, title } = req.body ?? {};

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
    isExist.title = title || isExist.title;
    isExist.content = content || isExist.content;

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
