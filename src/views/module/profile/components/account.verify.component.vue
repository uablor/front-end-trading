<template>
  <!-- Security Section -->
  <div class="bg-gray-800 rounded-lg p-6" v-if="securityData">
    <h2 class="text-xl font-semibold mb-4">{{ $t("security.title") }}</h2>

    <!-- Identity Verification -->
    <div class="mb-4">
      <div class="flex items-center justify-between">
        <p>{{ $t("security.identityVerification") }}</p>
        
        <verify2FA :is2faEnabled="securityData.is_2fa_enabled" />
      </div>
      <p class="text-sm text-gray-400 mt-2">
        {{ $t("security.identityVerificationInfo") }}
      </p>
    </div>

    <!-- Change Password -->
    <div class="mb-4">
      <div class="flex items-center justify-between">
        <p>{{ $t("security.password") }}</p>
        <button
          class="bg-red-500 hover:bg-red-400 text-white px-4 py-2 rounded"
        >
          {{ $t("security.change") }}
        </button>
      </div>
      <p class="text-sm text-gray-400 mt-2">
        {{ $t("security.changePasswordInfo") }}
      </p>
    </div>

    <!-- 2FA -->
    <div class="mb-4">
      <div class="flex items-center justify-between">
        <p>{{ $t("security.twoFACode") }}</p>
        <input
          type="checkbox"
          class="toggle-checkbox"
          :checked="securityData.is_2fa_enabled"
          disabled
        />
      </div>
      <p class="text-sm text-gray-400 mt-2">
        {{ $t("security.twoFAInfo") }}
      </p>
    </div>

    <!-- Transaction Password -->
    <div class="mb-4">
      <div class="flex items-center justify-between">
        <p>{{ $t("security.transactionPassword") }}</p>
        <input type="checkbox" class="toggle-checkbox" />
      </div>
      <p class="text-sm text-gray-400 mt-2">
        {{ $t("security.transactionPasswordInfo") }}
      </p>
    </div>
  </div>

</template>

<script setup>
import verify2FA from "./verify2FA.vue"
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
import two from "./two.vue";
const securityData = ref(null); 
const openmodel = ref(false);
const router = useRouter();


onMounted(async () => {
  try {
    const response = await axios.get("user/");
    if (response.data.results && response.data.results.length > 0) {
      securityData.value = response.data.results[0];
    } else {
      console.log("No user data found.");
    }
  } catch (error) {
    console.error("Error fetching security data:", error);
  }
});

</script>

<style scoped>
.background-color {
  background-color: #1f1f1f;
  /* border: 1px solid #ffffff; */
}
.toggle-checkbox {
  width: 2rem;
  height: 1rem;
  background-color: #374151;
  border-radius: 9999px;
  position: relative;
  outline: none;
  appearance: none;
  cursor: pointer;
}

.toggle-checkbox:checked {
  background-color: #22c55e;
}

.toggle-checkbox:checked::after {
  content: "";
  position: absolute;
  top: 0.125rem;
  left: 1rem;
  width: 0.75rem;
  height: 0.75rem;
  background-color: white;
  border-radius: 50%;
}

.toggle-checkbox::after {
  content: "";
  position: absolute;
  top: 0.125rem;
  left: 0.125rem;
  width: 0.75rem;
  height: 0.75rem;
  background-color: white;
  border-radius: 50%;
}
</style>
