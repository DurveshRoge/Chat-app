const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
	name: { type: String, required: true },
	email: { type: String, required: true, unique: true, lowercase: true, index: true },
	passwordHash: { type: String, required: true },
	lastSeenAt: { type: Date, default: null },
	isOnline: { type: Boolean, default: false }
}, { timestamps: true });

userSchema.methods.toSafeJSON = function () {
	return {
		id: this._id.toString(),
		name: this.name,
		email: this.email,
		lastSeenAt: this.lastSeenAt,
		isOnline: this.isOnline
	};
};

module.exports = mongoose.model('User', userSchema);


