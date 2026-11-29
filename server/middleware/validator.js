/**
 * Middleware function to validate request body against a schema.
 *
 * @param {object} schema - The schema to validate the request body against.
 * @returns {function} - The middleware function that performs the validation.
 */
const validate = (schema) => async (req, res, next) => {
    try {
        const validatedBody = await schema.parseAsync(req.body);
        req.body = validatedBody;
        next();
    } catch (error) {
        console.log(error);
        const message = error.issues?.[0]?.message || error.message || 'Validation failed';
        res.status(400).json({ success: false, message });
    }
};

module.exports = validate;