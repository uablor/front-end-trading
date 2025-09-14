<template>
    <div class="max-w-sm mx-auto p-6 rounded-lg shadow-lg text-white">
      <h3 class="text-xl font-semibold text-center mb-6">กรุณากรอก OTP เพื่อเปิดใช้งาน 2FA</h3>
  
      <!-- OTP Form -->
      <form @submit.prevent="validateOTP" class="space-y-4">
        <div>
          <label for="otp" class="block text-sm font-medium">OTP</label>
          <input
            type="text"
            id="otp"
            v-model="otp"
            required
            class="mt-1 block h-11 w-full p-2 border border-gray-600 bg-gray-700 rounded focus:ring focus:ring-blue-500"
          />
        </div>
  
        <div>

          <button
            type="submit"
            :disabled="loading"
            class="w-full bg-green-700 py-4 text-white px-4 rounded-md hover:bg-green-400 focus:outline-none focus:ring-2 focus:bg-green-400 focus:ring-opacity-50 transition-all duration-300"
          >
            ยืนยัน OTP
          </button>
        </div>
  
        <!-- Error or Success Messages -->
        <div v-if="message" class="mt-4 p-2 rounded-md text-center">
          {{ message }}
        </div>
      </form>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue';
  import { AxiosError } from 'axios';
  import { useRouter } from 'vue-router'; // Import Vue Router
  import axios from '@/services/axios';
  
  const otp = ref<string>(''); // OTP input value
  const message = ref<string | null>(null); // Message to display
  const messageType = ref<string>(''); // Class for message type (error/success)
  const loading = ref<boolean>(false); // Loading state to disable the button
  
  const router = useRouter(); // Initialize the router
  
  const validateOTP = async () => {
    if (!otp.value) return;
  
    loading.value = true; // Show loading state while the request is in progress
  
    try {
      // Make POST request to the backend to validate OTP
      const response = await axios.post('validate-otp/', { otp: otp.value });
  
      // On success, show the success message and navigate to /profile
      message.value = response.data.detail;
      messageType.value = 'success';
  
      // Navigate to /profile page
      router.push('/profile');
      window.location.reload(); 
    } catch (error: any) {
      const axiosError = error as AxiosError;
      // Handle error response
      if (axiosError.response && axiosError.response.data) {
        messageType.value = 'error';
      } else {
        message.value = 'เกิดข้อผิดพลาด';
        messageType.value = 'error';
      }
    } finally {
      loading.value = false; // Hide loading state after the request is completed
    }
  };
  </script>
  
  
  <style scoped>
  /* Style for success message */
  .success {
    color: green;
  }
  
  /* Style for error message */
  .error {
    color: red;
  }
  </style>
  