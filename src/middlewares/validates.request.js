import { validationResult } from "express-validator";

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    // Collect all error messages
    const extractedErrors = errors
      .array({ onlyFirstError: true })
      .map((err) => ({
        field: err.path,
        message: err.msg,
      }));

    return res.status(400).json({
      success: false,
      errors: extractedErrors,
    });
  }
  next();
};
