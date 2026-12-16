
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// const API_URL = (
//   process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
// ).replace(/\/$/, "");

// export default function AdminLoginPage() {
//   const router = useRouter();

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       const response = await fetch(
//         `${API_URL}/api/registrations/admin/login/`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             username: username.trim(),
//             password,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.message || "Login gagal. Periksa username dan password."
//         );
//       }

//       if (!data.token) {
//         throw new Error("Token tidak diterima dari server.");
//       }

//       // sessionStorage.setItem("adminToken", data.token);
//       // sessionStorage.setItem("adminUsername", data.username);

//       // router.push("/admin/dashboard");
//       sessionStorage.setItem("adminToken", data.token);
//       sessionStorage.setItem("adminUsername", data.username);

//       console.log("LOGIN RESPONSE:", data);
//       console.log("TOKEN TERSIMPAN:", sessionStorage.getItem("adminToken"));

//       alert("Token berhasil disimpan!");

//       router.push("/admin/dashboard");
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Tidak dapat terhubung ke server."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
//       <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
//         <div className="mb-8 text-center">
//           <h1 className="text-3xl font-bold text-white">
//             Admin Login
//           </h1>
//           <p className="mt-2 text-sm text-slate-400">
//             Masuk untuk mengelola TournamentHub
//           </p>
//         </div>

//         <form onSubmit={handleLogin} className="space-y-5">
//           <div>
//             <label className="mb-2 block text-sm font-medium text-slate-300">
//               Username
//             </label>
//             <input
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               placeholder="Masukkan username"
//               autoComplete="username"
//               required
//               className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
//             />
//           </div>

//           <div>
//             <label className="mb-2 block text-sm font-medium text-slate-300">
//               Password
//             </label>

//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Masukkan password"
//                 autoComplete="current-password"
//                 required
//                 className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 pr-24 text-white outline-none focus:border-blue-500"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-400"
//               >
//                 {showPassword ? "Sembunyikan" : "Lihat"}
//               </button>
//             </div>
//           </div>

//           {error && (
//             <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">
//               {error}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {loading ? "Memproses..." : "Masuk sebagai Admin"}
//           </button>
//         </form>

//         <p className="mt-6 text-center text-xs text-slate-500">
//           TournamentHub Admin Panel
//         </p>
//       </div>
//     </main>
//   );
// }




"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/$/, "");

type LoginResponse = {
  message: string;
  token: string;
  username: string;
  role: "superadmin" | "organizer";
  redirect_url: string;
  organizer: {
    id: number;
    name: string;
  } | null;
};

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/registrations/admin/login/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username.trim(),
            password,
          }),
        }
      );

      const data: LoginResponse = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Login gagal. Periksa username dan password."
        );
      }

      if (!data.token) {
        throw new Error("Token tidak diterima dari server.");
      }

      if (
        data.role !== "superadmin" &&
        data.role !== "organizer"
      ) {
        throw new Error("Role akun tidak dikenali.");
      }

      // Simpan informasi login
      sessionStorage.setItem("adminToken", data.token);
      sessionStorage.setItem("adminUsername", data.username);
      sessionStorage.setItem("adminRole", data.role);

      // Simpan informasi Organizer jika login sebagai Organizer
      if (data.organizer) {
        sessionStorage.setItem(
          "organizerId",
          String(data.organizer.id)
        );

        sessionStorage.setItem(
          "organizerName",
          data.organizer.name
        );
      } else {
        sessionStorage.removeItem("organizerId");
        sessionStorage.removeItem("organizerName");
      }

      // Arahkan berdasarkan role
      if (data.role === "superadmin") {
        router.replace("/superadmin/dashboard");
      } else {
        router.replace("/admin/dashboard");
      }

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Tidak dapat terhubung ke server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            Admin Login
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Masuk untuk mengelola TournamentHub
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              autoComplete="username"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 pr-24 text-white outline-none focus:border-blue-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-400"
              >
                {showPassword ? "Sembunyikan" : "Lihat"}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Memproses..." : "Masuk sebagai Admin"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          TournamentHub Admin Panel
        </p>
      </div>
    </main>
  );
}
