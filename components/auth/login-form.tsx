"use client";

import { useState } from "react";
import { Eye, EyeOff, CheckCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

type FormErrors = {
  email?: string;
  password?: string;
  firstName?: string;
  lastName?: string;
  general?: string;
};

type LoginFormProps = {
  mode: "login" | "signup";
  isLoading: boolean;
  onSubmit: (formData: FormData) => Promise<void>;
  onSocialLogin: (provider: string) => void;
  onModeChange: (mode: "login" | "signup") => void;
};

export function LoginForm({
  mode,
  isLoading,
  onSubmit,
  onSocialLogin,
  onModeChange,
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberedEmail] = useState(() => {
    if (typeof window === "undefined") {
      return "";
    }
    return localStorage.getItem("rememberEmail") ?? "";
  });
  const [rememberMe, setRememberMe] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return Boolean(localStorage.getItem("rememberEmail"));
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (formData: FormData): boolean => {
    const newErrors: FormErrors = {};
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email) {
      newErrors.email = "L'adresse email est requise";
    } else if (!validateEmail(email)) {
      newErrors.email = "Veuillez entrer une adresse email valide";
    }

    if (!password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (password.length < 6) {
      newErrors.password = "Le mot de passe doit contenir au moins 6 caractères";
    }

    if (mode === "signup") {
      const firstName = formData.get("firstName") as string;
      const lastName = formData.get("lastName") as string;

      if (!firstName) {
        newErrors.firstName = "Le prénom est requis";
      }
      if (!lastName) {
        newErrors.lastName = "Le nom est requis";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (!validateForm(formData)) {
      return;
    }

    setSuccessMessage("");

    try {
      await onSubmit(formData);

      if (rememberMe) {
        const email = formData.get("email") as string;
        localStorage.setItem("rememberEmail", email);
      } else {
        localStorage.removeItem("rememberEmail");
      }

      setSuccessMessage(
        mode === "login"
          ? "Bienvenue ! Vous êtes connecté."
          : "Compte créé avec succès ! Bienvenue."
      );
    } catch {
      setErrors({ general: "Une erreur s'est produite. Veuillez réessayer." });
    }
  };

  const handleModeChange = (newMode: "login" | "signup") => {
    setErrors({});
    setSuccessMessage("");
    onModeChange(newMode);
  };

  const clearFieldError = (field: keyof FormErrors) => {
    if (!errors[field]) {
      return;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
      general: undefined,
    }));
  };

  return (
    <div>
      {/* Tab Toggle */}
      <div className="mb-6 flex gap-2 rounded-lg bg-[#f0f3f7] p-1">
        <button
          type="button"
          onClick={() => handleModeChange("login")}
          className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all duration-300 ${
            mode === "login"
              ? "bg-white text-[#FF5A2A] shadow-sm"
              : "text-[#324867] hover:text-[#202A3B]"
          }`}
        >
          Connexion
        </button>
        <button
          type="button"
          onClick={() => handleModeChange("signup")}
          className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all duration-300 ${
            mode === "signup"
              ? "bg-white text-[#FF5A2A] shadow-sm"
              : "text-[#324867] hover:text-[#202A3B]"
          }`}
        >
          Inscription
        </button>
      </div>

      {/* Error Message */}
      {errors.general && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50/50 p-4 text-sm text-red-700">
          {errors.general}
        </div>
      )}

      {/* Success Message */}
      {successMessage && (
        <div className="mb-5 flex items-center gap-3 rounded-lg border border-green-200 bg-green-50/50 p-4">
          <CheckCircleIcon className="h-5 w-5 text-green-600" />
          <span className="text-sm text-green-700">{successMessage}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Signup - Name Fields */}
        {mode === "signup" && (
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label
                htmlFor="firstName"
                className="text-sm font-medium text-[#202A3B]"
              >
                Prénom
              </Label>
              <Input
                id="firstName"
                name="firstName"
                placeholder="Jean"
                disabled={isLoading}
                autoComplete="given-name"
                onChange={() => clearFieldError("firstName")}
                aria-invalid={Boolean(errors.firstName)}
                className="border-[#c7cfdb]/60 bg-white/50 text-[#202A3B] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#FF5A2A] focus:bg-white focus:ring-2 focus:ring-[#FF5A2A]/20"
              />
              {errors.firstName && (
                <p className="text-xs text-red-600">{errors.firstName}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="lastName"
                className="text-sm font-medium text-[#202A3B]"
              >
                Nom
              </Label>
              <Input
                id="lastName"
                name="lastName"
                placeholder="Dupont"
                disabled={isLoading}
                autoComplete="family-name"
                onChange={() => clearFieldError("lastName")}
                aria-invalid={Boolean(errors.lastName)}
                className="border-[#c7cfdb]/60 bg-white/50 text-[#202A3B] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#FF5A2A] focus:bg-white focus:ring-2 focus:ring-[#FF5A2A]/20"
              />
              {errors.lastName && (
                <p className="text-xs text-red-600">{errors.lastName}</p>
              )}
            </div>
          </div>
        )}

        {/* Email Field */}
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-sm font-medium text-[#202A3B]"
          >
            Adresse email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="vous@example.com"
            disabled={isLoading}
            defaultValue={rememberedEmail}
            autoComplete="email"
            onChange={() => clearFieldError("email")}
            aria-invalid={Boolean(errors.email)}
            className="border-[#c7cfdb]/60 bg-white/50 text-[#202A3B] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#FF5A2A] focus:bg-white focus:ring-2 focus:ring-[#FF5A2A]/20"
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <Label
            htmlFor="password"
            className="text-sm font-medium text-[#202A3B]"
          >
            Mot de passe
          </Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              disabled={isLoading}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              onChange={() => clearFieldError("password")}
              aria-invalid={Boolean(errors.password)}
              className="border-[#c7cfdb]/60 bg-white/50 pr-10 text-[#202A3B] placeholder:text-[#9CA3AF] transition-all duration-200 focus:border-[#FF5A2A] focus:bg-white focus:ring-2 focus:ring-[#FF5A2A]/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] transition-colors duration-200 hover:text-[#324867] disabled:opacity-50"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-red-600">{errors.password}</p>
          )}
        </div>

        {/* Remember Me & Forgot Password */}
        {mode === "login" && (
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isLoading}
                className="h-4 w-4 cursor-pointer rounded border-[#c7cfdb]/60 bg-white/50 text-[#FF5A2A] transition-all duration-200 checked:bg-[#FF5A2A] focus:ring-2 focus:ring-[#FF5A2A]/20"
              />
              <span className="text-xs font-medium text-[#324867]">
                Se souvenir de moi
              </span>
            </label>
            <a
              href="/forgot-password"
              className="text-xs font-medium text-[#FF5A2A] transition-colors duration-200 hover:text-[#e54d20]"
            >
              Mot de passe oublié ?
            </a>
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="mt-6 w-full bg-[#FF5A2A] text-base font-semibold text-white transition-all duration-300 hover:bg-[#e54d20] disabled:opacity-70"
          size="lg"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Chargement...
            </span>
          ) : mode === "login" ? (
            "Se connecter"
          ) : (
            "Créer mon compte"
          )}
        </Button>

        {/* Divider */}
        <div className="relative py-4">
          <Separator className="bg-[#c7cfdb]/30" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-xs text-[#9CA3AF]">
            ou
          </span>
        </div>

        {/* Social Login */}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onSocialLogin("google")}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#c7cfdb]/50 bg-white/50 px-4 py-3 text-sm font-medium text-[#324867] transition-all duration-200 hover:bg-white/80 hover:border-[#c7cfdb] disabled:opacity-50"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
                fill="currentColor"
                opacity="0.1"
              />
            </svg>
            Google
          </button>
        </div>
      </form>

      {/* Footer Link */}
      <p className="mt-6 text-center text-xs text-[#9CA3AF]">
        {mode === "login" ? (
          <>
            Pas encore de compte ?{" "}
            <button
              type="button"
              onClick={() => handleModeChange("signup")}
              className="font-semibold text-[#FF5A2A] transition-colors duration-200 hover:text-[#e54d20]"
            >
              S&apos;inscrire
            </button>
          </>
        ) : (
          <>
            Déjà inscrit ?{" "}
            <button
              type="button"
              onClick={() => handleModeChange("login")}
              className="font-semibold text-[#FF5A2A] transition-colors duration-200 hover:text-[#e54d20]"
            >
              Se connecter
            </button>
          </>
        )}
      </p>
    </div>
  );
}
