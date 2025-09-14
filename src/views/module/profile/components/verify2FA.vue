<template>
  <button
    class="px-4 py-2 rounded"
    :class="{
      'bg-green-500 hover:bg-green-400': !is2faEnabled,
      'bg-gray-500 cursor-not-allowed': is2faEnabled,
    }"
    @click="openModal"
    :disabled="is2faEnabled"
  >
    <span v-if="!is2faEnabled">
      {{ $t("security.verifyNow") }}
    </span>

    <span v-else>{{ $t("security.verified") }}</span>
  </button>

  <div
    v-if="showModal"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
  >
    <!-- Modal Content -->
    <div
      class="bg-gray-900 p-6 rounded-lg w-[500px] max-h-[630px] h-[770px] overflow-y-auto scrollbar-hidden"
    >
      <!-- Header -->
      <div class="flex justify-between items-center mb-4">
        <div class="text-lg text-white font-semibold">Deposit Crypto</div>
        <button @click="closeModal" class="text-gray-400 hover:text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div class="max-w-sm mx-auto rounded-lg shadow-lg text-white">
        <h3 class="text-xl font-semibold text-center mb-6">
          สแกน QR Code เพื่อเปิดใช้งาน 2FA
        </h3>

        <div v-if="qrCode">
          <img
            :src="'data:image/png;base64,' + qrCode"
            alt="QR Code"
            class="mx-auto h-[200px]"
          />
        </div>

        <p v-if="otpUrl" class="mt-4 text-center text-sm">
          OTP URL: {{ otpUrl }}
        </p>
      </div>
      <verifyTwo />
    </div>
  </div>
</template>

<script setup lang="ts">
import verifyTwo from "./verify.two.vue";
import { ref, onMounted } from "vue";
import axios from "@/services/axios";
defineProps({
  is2faEnabled: {
    type: Boolean,
    required: true,
  },
});
const otpUrl = ref<string | null>(null);
const qrCode = ref<string | null>(null);

onMounted(async () => {
  try {
    const response = await axios.post("generate-otp/");
    otpUrl.value = response.data.otp_url;
    qrCode.value = response.data.qr_code; // Base64 QR code string
  } catch (error) {
    console.error("ไม่สามารถสร้าง OTP ได้:", error);
  }
});

const showModal = ref(false);

const closeModal = () => {
  showModal.value = false;
};

const openModal = () => {
  console.log("Opening Modal...");
  showModal.value = true;
};
</script>

<style scoped>
/* Hide scrollbar while allowing scroll */
.scrollbar-hidden::-webkit-scrollbar {
  display: none;
}

.scrollbar-hidden {
  -ms-overflow-style: none; /* for Internet Explorer and Edge */
  scrollbar-width: none; /* for Firefox */
}
</style>
