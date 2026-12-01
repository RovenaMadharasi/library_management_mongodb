import Member from "../models/Member.js";

export const addMember = async (req, res) => {
    try {
        const { name, email, phone } = req.body || {};

        if (!name?.trim() || !email?.trim() || !phone?.trim()) {
            return res.status(400).json({
                message: "Name, email and phone are required"
            });
        }

        const member = await Member.create({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim()
        });

        return res.status(201).json(member);

    } catch (error) {
        console.error(error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        return res.status(500).json({
            message: "Failed to register member"
        });
    }
};

export const getAllMembers = async (req, res) => {
    try {
        const members = await Member.find();

        return res.status(200).json(members);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to retrieve members"
        });
    }
};
