
import { useContext, useState } from "react";
import { FiKey } from "react-icons/fi";
import { isAxiosError } from "axios";
import { tokenContext } from "../../context/AuthContext";
import { ChangePassword } from "../../services/auth.services";

export default function Setting() {
    const { token } = useContext(tokenContext);

    const [password, setPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function validatePassword() {
        if (!password || !newPassword || !confirmPassword) {
            setError("Please fill in all fields.");
            return false;
        }

        if (newPassword.length < 8) {
            setError("Password must be at least 8 characters.");
            return false;
        }

        if (!/[A-Z]/.test(newPassword)) {
            setError("Password must contain an uppercase letter.");
            return false;
        }

        if (!/[a-z]/.test(newPassword)) {
            setError("Password must contain a lowercase letter.");
            return false;
        }

        if (!/[0-9]/.test(newPassword)) {
            setError("Password must contain a number.");
            return false;
        }

        if (!/[^A-Za-z0-9]/.test(newPassword)) {
            setError("Password must contain a special character.");
            return false;
        }

        if (newPassword !== confirmPassword) {
            setError("New password and confirmation do not match.");
            return false;
        }

        if (password === newPassword) {
            setError("Your new password must be different from the current password.");
            return false;
        }

        return true;
    }

    async function handleChangePassword(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!validatePassword()) return;

        if (!token) {
            setError("You must be logged in to change your password.");
            return;
        }

        setLoading(true);

        try {
            const data = await ChangePassword(
                token,
                password,
                newPassword
            );

            console.log("Change password response:", data);

            setSuccess(data.message || "Your password has been changed successfully.");

            setPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (error) {
            if (isAxiosError(error)) {
                setError(
                    error.response?.data?.message ||
                    "Something went wrong. Please try again."
                );
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-[calc(100vh-56px)] bg-[#f1f2f6] px-4 py-6 sm:py-8">

            <div className="mx-auto max-w-[630px] rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

                {/* Header */}
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-500">
                        <FiKey size={20} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                            Change Password
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Keep your account secure by using a strong password.
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleChangePassword} className="space-y-4">

                    {/* Current Password */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Current password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter current password"
                            autoComplete="current-password"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* New Password */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            New password
                        </label>

                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password"
                            autoComplete="new-password"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                        />

                        <p className="mt-1.5 text-xs text-gray-500">
                            At least 8 characters with uppercase, lowercase, number, and special character.
                        </p>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Confirm new password
                        </label>

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter new password"
                            autoComplete="new-password"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Success Message */}
                    {success && (
                        <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-600">
                            {success}
                        </p>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-blue-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Updating..." : "Update password"}
                    </button>

                </form>
            </div>
        </main>
    );
}
