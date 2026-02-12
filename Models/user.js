import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // JWT standard fields
    iss: { type: String }, // issuer
    azp: { type: String }, // authorized party
    aud: { type: String }, // audience
    sub: { type: String, required: true, unique: true }, // unique Google ID
    email: { type: String, required: true, unique: true },
    email_verified: { type: Boolean },
    nbf: { type: Number }, // not before timestamp (optional)
    name: { type: String },
    picture: { type: String },
    given_name: { type: String },
    family_name: { type: String },
    iat: { type: Number }, // issued at
    exp: { type: Number }, // expiration
    jti: { type: String }, // JWT ID
  },
  { timestamps: true }, // createdAt & updatedAt
);

const User = mongoose.model("User", userSchema);

export default User; // ✅ default export
