<template>
  
    <div class="max-w-sm mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h3 class="text-xl font-semibold text-center mb-6">สแกน QR Code เพื่อเปิดใช้งาน 2FA</h3>
  
      <div v-if="qrCode">
        <img :src="'data:image/png;base64,' + qrCode" alt="QR Code" class="mx-auto" />
      </div>
  
      <p v-if="otpUrl" class="mt-4 text-center text-sm text-gray-600">OTP URL: {{ otpUrl }}</p>
    </div>
    <verifyTwo />
  </template>
  
  <script setup lang="ts">
  import verifyTwo from "./verify.two.vue"
  import { ref, onMounted } from 'vue';
  import axios from 'axios';
  
  const otpUrl = ref<string | null>(null);
  const qrCode = ref<string | null>(null);
  
  onMounted(async () => {
    try {
      const response = await axios.post('generate-otp/');
      otpUrl.value = response.data.otp_url;
      qrCode.value = response.data.qr_code;  // Base64 QR code string
    } catch (error) {
      console.error('ไม่สามารถสร้าง OTP ได้:', error);
    }
  });
  </script>
  
  <style scoped>
  /* สามารถเพิ่มการออกแบบพิเศษที่ต้องการได้ */
  </style>
  