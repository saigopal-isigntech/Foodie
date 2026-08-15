import {
  Check,
  Edit3,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { type FormEvent, useState } from "react";

interface ProfileData {
  name: string;
  email: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

const initialProfile: ProfileData = {
  name: "Sai Gopal",
  email: "saigopal@example.com",
  mobile: "9876543210",
  address: "H.No 12-34, Main Road",
  city: "Hyderabad",
  state: "Telangana",
  pincode: "500001",
};

const Profile = () => {
  const [profile, setProfile] =
    useState<ProfileData>(initialProfile);

  const [formData, setFormData] =
    useState<ProfileData>(initialProfile);

  const [isEditing, setIsEditing] =
    useState(false);

  const [errors, setErrors] = useState<
    Partial<Record<keyof ProfileData, string>>
  >({});

  const [success, setSuccess] =
    useState(false);

  const handleChange = (
    field: keyof ProfileData,
    value: string,
  ) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: "",
    }));

    setSuccess(false);
  };

  const validate = () => {
    const newErrors: Partial<
      Record<keyof ProfileData, string>
    > = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email,
      )
    ) {
      newErrors.email =
        "Enter a valid email address";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile =
        "Mobile number is required";
    } else if (
      !/^[6-9]\d{9}$/.test(formData.mobile)
    ) {
      newErrors.mobile =
        "Enter a valid 10-digit mobile number";
    }

    if (!formData.address.trim()) {
      newErrors.address =
        "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!formData.pincode.trim()) {
      newErrors.pincode =
        "Pincode is required";
    } else if (
      !/^\d{6}$/.test(formData.pincode)
    ) {
      newErrors.pincode =
        "Enter a valid 6-digit pincode";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setProfile(formData);
    setIsEditing(false);
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  const handleCancel = () => {
    setFormData(profile);
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-sm font-semibold text-orange-500">
              Account
            </p>

            <h1 className="mt-1 text-3xl font-black text-zinc-900">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-zinc-500">
              Manage your personal information and
              delivery address.
            </p>
          </div>

          {!isEditing && (
            <button
              type="button"
              onClick={() => {
                setFormData(profile);
                setIsEditing(true);
                setSuccess(false);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              <Edit3 size={17} />
              Edit Profile
            </button>
          )}
        </div>

        {/* Success */}
        {success && (
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500 text-white">
              <Check size={16} />
            </div>

            Profile updated successfully.
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">

          {/* Profile Card */}
          <aside className="h-fit rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-orange-100 text-3xl font-black text-orange-500">
              {profile.name.charAt(0).toUpperCase()}
            </div>

            <div className="mt-5 text-center">
              <h2 className="text-xl font-black text-zinc-900">
                {profile.name}
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                Foodie Customer
              </p>
            </div>

            <div className="mt-6 space-y-4 border-t border-zinc-100 pt-6">

              <div className="flex items-center gap-3">
                <Mail
                  size={17}
                  className="shrink-0 text-orange-500"
                />

                <p className="truncate text-sm text-zinc-600">
                  {profile.email}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={17}
                  className="shrink-0 text-orange-500"
                />

                <p className="text-sm text-zinc-600">
                  +91 {profile.mobile}
                </p>
              </div>

            </div>
          </aside>

          {/* Form */}
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <User size={20} />
              </div>

              <div>
                <h2 className="font-black text-zinc-900">
                  Personal Information
                </h2>

                <p className="text-xs text-zinc-500">
                  Your basic account information
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-7"
            >

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-zinc-700"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    disabled={!isEditing}
                    value={formData.name}
                    onChange={(event) =>
                      handleChange(
                        "name",
                        event.target.value,
                      )
                    }
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                      errors.name
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-zinc-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    } disabled:bg-zinc-50 disabled:text-zinc-500`}
                  />

                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-zinc-700"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    disabled={!isEditing}
                    value={formData.email}
                    onChange={(event) =>
                      handleChange(
                        "email",
                        event.target.value,
                      )
                    }
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                      errors.email
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-zinc-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    } disabled:bg-zinc-50 disabled:text-zinc-500`}
                  />

                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Mobile */}
                <div>
                  <label
                    htmlFor="mobile"
                    className="mb-2 block text-sm font-semibold text-zinc-700"
                  >
                    Mobile Number
                  </label>

                  <input
                    id="mobile"
                    type="tel"
                    maxLength={10}
                    disabled={!isEditing}
                    value={formData.mobile}
                    onChange={(event) =>
                      handleChange(
                        "mobile",
                        event.target.value.replace(
                          /\D/g,
                          "",
                        ),
                      )
                    }
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                      errors.mobile
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-zinc-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    } disabled:bg-zinc-50 disabled:text-zinc-500`}
                  />

                  {errors.mobile && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.mobile}
                    </p>
                  )}
                </div>

              </div>

              {/* Address */}
              <div className="mt-8 border-t border-zinc-100 pt-7">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <h2 className="font-black text-zinc-900">
                      Saved Address
                    </h2>

                    <p className="text-xs text-zinc-500">
                      Your preferred delivery address
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-5">

                  <div>
                    <label
                      htmlFor="address"
                      className="mb-2 block text-sm font-semibold text-zinc-700"
                    >
                      Address
                    </label>

                    <textarea
                      id="address"
                      rows={3}
                      disabled={!isEditing}
                      value={formData.address}
                      onChange={(event) =>
                        handleChange(
                          "address",
                          event.target.value,
                        )
                      }
                      className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition ${
                        errors.address
                          ? "border-red-400"
                          : "border-zinc-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                      } disabled:bg-zinc-50 disabled:text-zinc-500`}
                    />

                    {errors.address && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">

                    {/* City */}
                    <div>
                      <label
                        htmlFor="city"
                        className="mb-2 block text-sm font-semibold text-zinc-700"
                      >
                        City
                      </label>

                      <input
                        id="city"
                        type="text"
                        disabled={!isEditing}
                        value={formData.city}
                        onChange={(event) =>
                          handleChange(
                            "city",
                            event.target.value,
                          )
                        }
                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                          errors.city
                            ? "border-red-400"
                            : "border-zinc-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                        } disabled:bg-zinc-50 disabled:text-zinc-500`}
                      />

                      {errors.city && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    {/* State */}
                    <div>
                      <label
                        htmlFor="state"
                        className="mb-2 block text-sm font-semibold text-zinc-700"
                      >
                        State
                      </label>

                      <input
                        id="state"
                        type="text"
                        disabled={!isEditing}
                        value={formData.state}
                        onChange={(event) =>
                          handleChange(
                            "state",
                            event.target.value,
                          )
                        }
                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                          errors.state
                            ? "border-red-400"
                            : "border-zinc-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                        } disabled:bg-zinc-50 disabled:text-zinc-500`}
                      />

                      {errors.state && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.state}
                        </p>
                      )}
                    </div>

                    {/* Pincode */}
                    <div>
                      <label
                        htmlFor="pincode"
                        className="mb-2 block text-sm font-semibold text-zinc-700"
                      >
                        Pincode
                      </label>

                      <input
                        id="pincode"
                        type="text"
                        maxLength={6}
                        disabled={!isEditing}
                        value={formData.pincode}
                        onChange={(event) =>
                          handleChange(
                            "pincode",
                            event.target.value.replace(
                              /\D/g,
                              "",
                            ),
                          )
                        }
                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
                          errors.pincode
                            ? "border-red-400"
                            : "border-zinc-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                        } disabled:bg-zinc-50 disabled:text-zinc-500`}
                      />

                      {errors.pincode && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.pincode}
                        </p>
                      )}
                    </div>

                  </div>
                </div>
              </div>

              {/* Buttons */}
              {isEditing && (
                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-zinc-100 pt-6 sm:flex-row sm:justify-end">

                  <button
                    type="button"
                    onClick={handleCancel}
                    className="rounded-xl border border-zinc-200 px-6 py-3 text-sm font-bold text-zinc-700 transition hover:bg-zinc-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                  >
                    Save Changes
                  </button>

                </div>
              )}
            </form>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Profile;