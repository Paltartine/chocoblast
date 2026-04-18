import './App.css'

import { useState, useEffect, createContext, useContext } from "react";
// import axios from "axios";
import { Toaster, toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";
import { Bomb, Trash2, Check, Plus, Sparkles, LogIn, LogOut, Lock, User } from "lucide-react";

// const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
// const API = `${BACKEND_URL}/api`;

// Configure axios to send cookies
// axios.defaults.withCredentials = true;

// Auth Context
const AuthContext = createContext(null);

// const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null = checking, false = not logged in, object = logged in
  const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   checkAuth();
  // }, []);

  // const checkAuth = async () => {
  //   try {
  //     const response = await axios.get(`${API}/auth/me`);
  //     setUser(response.data);
  //   } catch (e) {
  //     setUser(false);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // const login = async (email, password) => {
  //   const response = await axios.post(`${API}/auth/login`, { email, password });
  //   setUser(response.data);
  //   return response.data;
  // };

  // const logout = async () => {
  //   await axios.post(`${API}/auth/logout`);
  //   setUser(false);
  // };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, logout, isAdmin: user?.role === "admin" }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Login Dialog Component
const LoginDialog = ({ open, onOpenChange }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    // try {
    //   await login(email, password);
    //   toast.success("Connecté en tant qu'administrateur ! 🔓");
    //   onOpenChange(false);
    //   setEmail("");
    //   setPassword("");
    // } catch (e) {
    //   const detail = e.response?.data?.detail;
    //   setError(typeof detail === "string" ? detail : "Erreur de connexion");
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent 
        className="bg-white border-[3px] border-[#0A0A0A] brutalist-shadow rounded-none max-w-md"
        data-testid="login-dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-outfit font-bold text-2xl text-[#4A2B1D] flex items-center gap-2">
            <Lock className="w-6 h-6" />
            Connexion Admin
          </DialogTitle>
          <DialogDescription className="font-manrope text-[#0A0A0A] opacity-70">
            Connectez-vous pour valider ou supprimer des chocoblasts.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {error && (
            <div className="bg-[#FF4545] text-white p-3 border-[3px] border-[#0A0A0A] font-manrope text-sm">
              {error}
            </div>
          )}
          <div>
            <label className="font-manrope font-semibold text-[#0A0A0A] block mb-2">
              Email
            </label>
            <Input
              data-testid="login-email-input"
              type="email"
              placeholder="admin@chocoblast.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-[3px] border-[#0A0A0A] rounded-none font-manrope text-lg py-5 focus:ring-2 focus:ring-[#FFB800]"
              required
            />
          </div>
          <div>
            <label className="font-manrope font-semibold text-[#0A0A0A] block mb-2">
              Mot de passe
            </label>
            <Input
              data-testid="login-password-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-[3px] border-[#0A0A0A] rounded-none font-manrope text-lg py-5 focus:ring-2 focus:ring-[#FFB800]"
              required
            />
          </div>
          <div className="flex gap-3">
            <DialogClose asChild>
              <Button
                type="button"
                data-testid="cancel-login-button"
                variant="outline"
                className="flex-1 border-[3px] border-[#0A0A0A] rounded-none font-outfit font-bold btn-press"
              >
                Annuler
              </Button>
            </DialogClose>
            <Button
              type="submit"
              data-testid="confirm-login-button"
              disabled={isSubmitting}
              className="flex-1 bg-[#4A2B1D] hover:bg-[#3a2216] text-white border-[3px] border-[#0A0A0A] rounded-none font-outfit font-bold btn-press"
            >
              <LogIn className="w-5 h-5 mr-2" />
              {isSubmitting ? "..." : "Connexion"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

type Chocoblast = {
  id: number;
  name: string;
  completed: boolean;
  created_at: string;
  completed_at?: string;
};

// Main App Content
const ChocoblastApp = () => {

  // const { user, isLoading: authLoading, logout, isAdmin } = useAuth();
  const isAdmin = true;
  const authLoading = false;


  const [chocoblasts, setChocoblasts] = useState<Chocoblast[]>([{ id: 1, name: "Exemple de chocoblast", completed: false, created_at: new Date().toISOString() }]);
  const [newName, setNewName] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // useEffect(() => {
  //   fetchChocoblasts();
  // }, []);

  // const fetchChocoblasts = async () => {
  //   try {
  //     const response = await axios.get(`${API}/chocoblasts`);
  //     setChocoblasts(response.data);
  //   } catch (e) {
  //     console.error("Error fetching chocoblasts:", e);
  //     toast.error("Erreur lors du chargement des chocoblasts");
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // const addChocoblast = async () => {
  //   if (!newName.trim()) {
  //     toast.error("Veuillez entrer un nom !");
  //     return;
  //   }

  //   try {
  //     const response = await axios.post(`${API}/chocoblasts`, {
  //       name: newName.trim(),
  //     });
  //     setChocoblasts([...chocoblasts, response.data]);
  //     setNewName("");
  //     setIsDialogOpen(false);
  //     toast.success(`BOOM! ${response.data.name} a été chocoblasté ! 💣🍫`);
  //   } catch (e) {
  //     console.error("Error adding chocoblast:", e);
  //     toast.error("Erreur lors de l'ajout du chocoblast");
  //   }
  // };

  // const toggleComplete = async (id, currentStatus) => {
  //   if (!isAdmin) {
  //     toast.error("Seul l'administrateur peut valider un chocoblast");
  //     return;
  //   }

  //   try {
  //     const response = await axios.put(`${API}/chocoblasts/${id}`, {
  //       completed: !currentStatus,
  //     });
  //     setChocoblasts(
  //       chocoblasts.map((c) => (c.id === id ? response.data : c))
  //     );
  //     if (!currentStatus) {
  //       toast.success("Chocolats reçus ! Pardonné 🍫✅");
  //     } else {
  //       toast("Chocoblast réactivé !");
  //     }
  //   } catch (e) {
  //     console.error("Error updating chocoblast:", e);
  //     if (e.response?.status === 401 || e.response?.status === 403) {
  //       toast.error("Connectez-vous en tant qu'admin pour valider");
  //     } else {
  //       toast.error("Erreur lors de la mise à jour");
  //     }
  //   }
  // };

  // const deleteChocoblast = async (id, name) => {
  //   if (!isAdmin) {
  //     toast.error("Seul l'administrateur peut supprimer un chocoblast");
  //     return;
  //   }

  //   try {
  //     await axios.delete(`${API}/chocoblasts/${id}`);
  //     setChocoblasts(chocoblasts.filter((c) => c.id !== id));
  //     toast.success(`${name} a été supprimé de la liste`);
  //   } catch (e) {
  //     console.error("Error deleting chocoblast:", e);
  //     if (e.response?.status === 401 || e.response?.status === 403) {
  //       toast.error("Connectez-vous en tant qu'admin pour supprimer");
  //     } else {
  //       toast.error("Erreur lors de la suppression");
  //     }
  //   }
  // };

  // const handleLogout = async () => {
  //   try {
  //     await logout();
  //     toast.success("Déconnecté !");
  //   } catch (e) {
  //     console.error("Logout error:", e);
  //   }
  // };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const pendingCount = chocoblasts.filter((c) => !c.completed).length;
  const completedCount = chocoblasts.filter((c) => c.completed).length;

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#FFF5E6] flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-[#4A2B1D] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF5E6] p-4 md:p-8">
      <Toaster 
        position="top-center" 
        toastOptions={{
          style: {
            background: '#FFFFFF',
            border: '3px solid #0A0A0A',
            boxShadow: '4px 4px 0px #0A0A0A',
            fontFamily: 'Manrope, sans-serif',
          },
        }}
      />

      <LoginDialog open={isLoginOpen} onOpenChange={setIsLoginOpen} />

      {/* Header */}
      <header className="max-w-4xl mx-auto mb-8">
        {/* Auth Status Bar */}
        <div className="flex justify-end mb-4">
          {isAdmin ? (
            <div className="flex items-center gap-3">
              <span className="bg-[#00C853] text-white text-sm font-bold px-3 py-1 border-2 border-[#0A0A0A] flex items-center gap-1">
                <User className="w-4 h-4" />
                Admin
              </span>
              <Button
                data-testid="logout-button"
                // onClick={handleLogout}
                variant="outline"
                className="border-[3px] border-[#0A0A0A] rounded-none font-outfit font-bold btn-press text-sm"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Déconnexion
              </Button>
            </div>
          ) : (
            <Button
              data-testid="login-button"
              onClick={() => setIsLoginOpen(true)}
              variant="outline"
              className="border-[3px] border-[#0A0A0A] rounded-none font-outfit font-bold btn-press text-sm"
            >
              <LogIn className="w-4 h-4 mr-1" />
              Connexion Admin
            </Button>
          )}
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Bomb className="w-10 h-10 md:w-12 md:h-12 text-[#4A2B1D]" />
            <h1 
              className="font-outfit font-extrabold text-4xl md:text-5xl lg:text-6xl text-[#4A2B1D] tracking-tight"
              data-testid="app-title"
            >
              CHOCOBLAST
            </h1>
            <Bomb className="w-10 h-10 md:w-12 md:h-12 text-[#4A2B1D]" />
          </div>
          <p className="font-manrope text-[#4A2B1D] text-base md:text-lg opacity-80">
            PC déverrouillé = Chocolats à ramener ! 🍫
          </p>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="max-w-4xl mx-auto mb-8 grid grid-cols-2 gap-4">
        <div 
          className="bg-white border-[3px] border-[#0A0A0A] p-4 brutalist-shadow"
          data-testid="pending-count-card"
        >
          <p className="font-outfit font-bold text-3xl md:text-4xl text-[#FF4545]">{pendingCount}</p>
          <p className="font-manrope text-sm text-[#0A0A0A]">En attente</p>
        </div>
        <div 
          className="bg-white border-[3px] border-[#0A0A0A] p-4 brutalist-shadow"
          data-testid="completed-count-card"
        >
          <p className="font-outfit font-bold text-3xl md:text-4xl text-[#00C853]">{completedCount}</p>
          <p className="font-manrope text-sm text-[#0A0A0A]">Validés</p>
        </div>
      </div>

      {/* Add Button */}
      <div className="max-w-4xl mx-auto mb-8">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              data-testid="add-chocoblast-button"
              className="w-full bg-[#FFB800] hover:bg-[#e5a600] text-[#0A0A0A] font-outfit font-bold text-lg py-6 border-[3px] border-[#0A0A0A] brutalist-shadow btn-press rounded-none"
            >
              <Plus className="w-6 h-6 mr-2" />
              CHOCOBLASTER QUELQU'UN !
            </Button>
          </DialogTrigger>
          <DialogContent 
            className="bg-white border-[3px] border-[#0A0A0A] brutalist-shadow rounded-none max-w-md"
            data-testid="add-chocoblast-dialog"
          >
            <DialogHeader>
              <DialogTitle className="font-outfit font-bold text-2xl text-[#4A2B1D] flex items-center gap-2">
                <Bomb className="w-6 h-6" />
                Nouveau Chocoblast
              </DialogTitle>
              <DialogDescription className="font-manrope text-[#0A0A0A] opacity-70">
                Entrez le nom de la personne qui a laissé son PC déverrouillé.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <label className="font-manrope font-semibold text-[#0A0A0A] block mb-2">
                  Nom de la victime
                </label>
                <Input
                  data-testid="chocoblast-name-input"
                  placeholder="Ex: Jean-Pierre"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  // onKeyDown={(e) => e.key === "Enter" && addChocoblast()}
                  className="border-[3px] border-[#0A0A0A] rounded-none font-manrope text-lg py-5 focus:ring-2 focus:ring-[#FFB800]"
                />
              </div>
              <div className="flex gap-3">
                <DialogClose asChild>
                  <Button
                    data-testid="cancel-add-button"
                    variant="outline"
                    className="flex-1 border-[3px] border-[#0A0A0A] rounded-none font-outfit font-bold btn-press"
                  >
                    Annuler
                  </Button>
                </DialogClose>
                <Button
                  data-testid="confirm-add-button"
                  // onClick={addChocoblast}
                  className="flex-1 bg-[#4A2B1D] hover:bg-[#3a2216] text-white border-[3px] border-[#0A0A0A] rounded-none font-outfit font-bold btn-press"
                >
                  <Bomb className="w-5 h-5 mr-2" />
                  BLAST !
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Info Banner for non-admins */}
      {!isAdmin && (
        <div className="max-w-4xl mx-auto mb-6">
          <div className="bg-[#EBE3D5] border-[3px] border-[#0A0A0A] p-4 brutalist-shadow-sm flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#4A2B1D] flex-shrink-0" />
            <p className="font-manrope text-sm text-[#4A2B1D]">
              <strong>Mode visiteur :</strong> Vous pouvez ajouter et voir les chocoblasts. Connectez-vous en tant qu'admin pour valider ou supprimer.
            </p>
          </div>
        </div>
      )}

      {/* Chocoblast List */}
      <div className="max-w-4xl mx-auto">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-12 h-12 border-4 border-[#4A2B1D] border-t-transparent rounded-full mx-auto"></div>
            <p className="font-manrope mt-4 text-[#4A2B1D]">Chargement...</p>
          </div>
        ) : chocoblasts.length === 0 ? (
          <div 
            className="bg-white border-[3px] border-[#0A0A0A] p-8 brutalist-shadow text-center"
            data-testid="empty-state"
          >
            <img 
              src="https://static.prod-images.emergentagent.com/jobs/755de5de-8100-4f87-abbc-6972cda84c50/images/caeaf9ce482cf91163b9992cc59a0f2e63570e3ded95285327e8713c0bdddd15.png" 
              alt="Sad office worker"
              className="w-48 h-48 mx-auto mb-4 object-contain"
            />
            <h3 className="font-outfit font-bold text-xl text-[#4A2B1D] mb-2">
              Aucun chocoblast pour le moment !
            </h3>
            <p className="font-manrope text-[#0A0A0A] opacity-70">
              Tout le monde verrouille son PC... pour l'instant 😏
            </p>
          </div>
        ) : (
          <div className="space-y-4" data-testid="chocoblast-list">
            {chocoblasts.map((blast, index) => (
              <div
                key={blast.id}
                data-testid={`chocoblast-item-${blast.id}`}
                className={`bg-white border-[3px] border-[#0A0A0A] p-4 md:p-6 brutalist-shadow card-hover animate-fadeInUp opacity-0 stagger-${Math.min(index + 1, 10)} ${
                  blast.completed ? "bg-[#e8f5e9]" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Checkbox - only functional for admin */}
                  <div className="pt-1">
                    <Checkbox
                      data-testid={`chocoblast-checkbox-${blast.id}`}
                      checked={blast.completed}
                      // onCheckedChange={() => toggleComplete(blast.id, blast.completed)}
                      disabled={!isAdmin}
                      className={`brutalist-checkbox ${!isAdmin ? 'opacity-50 cursor-not-allowed' : ''}`}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 
                        className={`font-outfit font-bold text-xl md:text-2xl text-[#4A2B1D] truncate ${
                          blast.completed ? "line-through opacity-60" : ""
                        }`}
                        data-testid={`chocoblast-name-${blast.id}`}
                      >
                        {blast.name}
                      </h3>
                      {blast.completed && (
                        <span className="bg-[#00C853] text-white text-xs font-bold px-2 py-1 border-2 border-[#0A0A0A]">
                          PARDONNÉ
                        </span>
                      )}
                    </div>
                    <p className="font-manrope text-sm text-[#0A0A0A] opacity-60">
                      Chocoblasté le {formatDate(blast.created_at)}
                    </p>
                    {blast.completed && blast.completed_at && (
                      <p className="font-manrope text-sm text-[#00C853] mt-1 flex items-center gap-1">
                        <Check className="w-4 h-4" />
                        Chocolats ramenés le {formatDate(blast.completed_at)}
                      </p>
                    )}
                  </div>

                  {/* Delete Button - only for admin */}
                  {isAdmin && (
                    <Button
                      data-testid={`chocoblast-delete-${blast.id}`}
                      variant="ghost"
                      // onClick={() => deleteChocoblast(blast.id, blast.name)}
                      className="text-[#FF4545] hover:bg-[#FF4545] hover:text-white border-2 border-transparent hover:border-[#0A0A0A] rounded-none p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto mt-12 text-center">
        <div className="flex items-center justify-center gap-2 text-[#4A2B1D] opacity-60">
          <Sparkles className="w-4 h-4" />
          <p className="font-manrope text-sm">
            Verrouillez vos PC, sinon... 🍫
          </p>
          <Sparkles className="w-4 h-4" />
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    // <AuthProvider>
      <ChocoblastApp />
    // </AuthProvider>
  );
}
