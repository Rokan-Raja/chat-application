import * as Joi from "joi";

// UserSchema
export const UserSchema = Joi.object({
    name: Joi.string().min(3).max(40).required(),
    phone: Joi.string().pattern(/^\d{10}$/, "Phone number Must be 10 Digits").required(),
    password: Joi.string().required(),
    token: Joi.string().required(),
    key: Joi.string().required()
})

export const loginSchema = Joi.object({
    phone: Joi.string().pattern(/^\d{10}$/, "Phone number Must be 10 Digits").required(),
    password: Joi.string().required(),
})