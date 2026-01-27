import Joi from "joi";

// Auth validations
export const registerSchema = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  password: Joi.string().min(6).required(),
});

export const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

// User validations
export const updateUserProfileSchema = Joi.object({
  bio: Joi.string().max(500).optional(),
});

export const searchUsersSchema = Joi.object({
  q: Joi.string().min(1).required(),
});

// Post validations
export const createPostSchema = Joi.object({
  content: Joi.string().min(1).max(5000).required(),
});

export const updatePostSchema = Joi.object({
  content: Joi.string().min(1).max(5000).optional(),
  title: Joi.string().max(200).optional(),
});

// Like/Unlike validations
export const likeUnlikeSchema = Joi.object({
  postId: Joi.string().required(),
});

// Comment validations
export const addCommentSchema = Joi.object({
  text: Joi.string().min(1).max(1000).required(),
});
