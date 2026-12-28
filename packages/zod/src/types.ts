import z from "zod";

// schemas used to validate input data  at the time of creation
export const SignupSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  username: z.string().min(3).max(20).optional(),
  avatar: z.url().optional(),
});

export const SigninSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

// only defined types of user input field, not the server derived field like adminId/userId
export const RoomSchema = z.object({
  slug: z
    .string()
    .min(3, "Room name must be at least 3 characters")
    .max(30, "Room name must be at most 30 characters"),
});


export const ChatSchema = z.object({
  message: z.string().min(1, "Message cannot be empty").max(1000),
}); 