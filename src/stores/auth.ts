import router from "../router";
import { defineStore } from "pinia";
import { computed, reactive, ref } from "vue";
import axios from "../services/axios";
import Cookies from "js-cookie";


// const router = useRouter();

export const useAuthStore = defineStore("auth", () => {
  
  //   const tokenFromCookie = Cookies.get("access") || "";
  const tokenFromLocalStorage = localStorage.getItem("access") || "";
  const tokenFromCookie = Cookies.get("token") || "";

  const token = ref(tokenFromLocalStorage || tokenFromCookie);
  const user = reactive<any>({});

  const isAuth = computed(() => token.value !== "");

  const login = async (form: any) => {
    try {

        const res = await axios.post("user-login/", form);
        console.log("two = ",res.data.access)
        if (res.data.is_2fa_enabled) {
          router.push({
            name: "verify2fa",
            query: {
              email: form.email,
              twoFALoginToken: res.data.access,
            },
          });
        } else {
      console.log("two = ",res.data)
      const tokenData = res.data.access;
      token.value = tokenData;
      localStorage.setItem("access", token.value);
      Cookies.set("token", token.value, { expires: 7 });


      router.push({ name: "chart_buy_sell" });}

    } catch (err: any) {
      console.error("Login error:", err);
      if (err.response) {
        alert(err.response.data.non_field_errors);
      }
    }
  };
  const verify2FA = async (verify2FA: any) => {
    
    try {
      
      const res = await axios.post("validate-user-login-otp/", verify2FA);

      const tokenData = res.data.token;
      console.log(res.data)
      token.value = tokenData;
      localStorage.setItem("access", token.value);
      Cookies.set("token", token.value, { expires: 7 });

      router.push({ name: "chart_buy_sell" });
    } catch (error) {
      console.error("2FA Verification failed:", error);
      alert("Invalid 2FA code");
    }
  };

  const logout = () => {
    token.value = "";
  

    Object.keys(Cookies.get()).forEach(cookie => {
      Cookies.remove(cookie);
    });
  

    localStorage.clear();
    sessionStorage.clear();
  
    router.push({ name: "homepage" });
  };

  

  return {
    token,
    isAuth,
    user,
    login,
    logout,
    verify2FA
  };
});
