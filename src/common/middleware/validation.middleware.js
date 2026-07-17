export function validateBody(validator) {
    return function (req, res, next) {
      try {
        const validatedBody = validator(req.body);

        req.validated = {
          ...(req.validated || {}),
          body: validatedBody,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  }

  export function validateParams(schema) {
    return function (req, res, next) {
      try {
        const validatedParams = {};

        for (const key of Object.keys(schema)) {
          validatedParams[key] = schema[key](req.params[key]);
        }

        req.validated = {
          ...(req.validated || {}),
          params: validatedParams,
        };

        next();
      } catch (error) {
        next(error);
      }
    };
  }
