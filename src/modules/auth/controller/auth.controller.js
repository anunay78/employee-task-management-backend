import { successResponse, errorResponse } from "../../../utils/apiResponse.js";
import catchAsync from "../../../utils/asyncHandler.js";
import { generateToken, loginService, signupService } from "../services/auth.service.js";

export const signup = catchAsync(async (req, res) => {
    const user = await signupService(req.body);
    await user.save();
    return successResponse(res, 201, "User registered successfully");
});



export const login = catchAsync(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return errorResponse(res, 400, "Email & password required");
    }

    const user = await loginService(email, password,res);
    const token = generateToken(user);

    return successResponse(res, 200, "Login successful", {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
    });
});