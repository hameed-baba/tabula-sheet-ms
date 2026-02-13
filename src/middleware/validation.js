import Validator from "fastest-validator";

const v = new Validator();

const validate = (schema) => {
  return (req, res, next) => {
    const check = v.compile(schema);
    const result = check(req.body);

    if (result !== true) {
      return res.status(400).json({
        status: "error",
        errors: result,
      });
    }
    next();
  };
};

const validateParams = (schema) => {
  return (req, res, next) => {
    const check = v.compile(schema);
    const result = check(req.params);

    if (result !== true) {
      return res.status(400).json({
        status: "error",
        errors: result,
      });
    }
    next();
  };
};

export const registerValidation = validate({
  name: { type: "string", min: 2, max: 100, trim: true },
  email: { type: "email", normalize: true },
  password: { type: "string", min: 6, max: 100 },
});

export const loginValidation = validate({
  email: { type: "email", normalize: true },
  password: { type: "string", min: 1 },
});

export const updateUserValidation = validate({
  name: { type: "string", min: 2, max: 100, optional: true, trim: true },
  email: { type: "email", optional: true, normalize: true },
});

export const userIdValidation = validateParams({
  id: { type: "number", integer: true, positive: true, convert: true },
});

