import { defineStore } from "pinia";

export const useUserStore = defineStore("user", {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null, 
  }),

  actions: {
    async signUp(name, email, password, confirm_password) {
      try {
        const res = await fetch("https://api-contact.zoul.dev/api/users", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Accept": "application/json" 
          },
          body: JSON.stringify({ name, email, password, confirm_password }),
        });

        const contentType = res.headers.get("content-type");
        let data = {};
        if (contentType && contentType.includes("application/json")) {
            data = await res.json();
        }

        if (!res.ok) {
          console.error("Détails Erreur API (Status " + res.status + "):", data);
          return false;
        }

        this.user = data.user || data;
        return true;
      } catch (err) {
        console.error("Le serveur est injoignable ou crashé:", err);
        return false;
      }
    },

    async signIn(email, password) {
      try {
        const res = await fetch("https://api-contact.zoul.dev/api/users/login", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
          console.error("Erreur Connexion:", data);
          return false;
        }

        this.user = data.user || data;
        this.token = data.token;
        if (data.token) localStorage.setItem('token', data.token); 
        return true;
      } catch (err) {
        console.error("Erreur réseau Connexion:", err);
        return false;
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('token');
    }
  },
});