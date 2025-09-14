<template>
  <div class="bg-gray-800 rounded-lg p-6 w-[400px] mr-5 h-[500px]">
    <h2 class="text-xl font-semibold mb-4">{{ $t('profile.title') }}</h2>

    <!-- Show loading indicator -->
    <div v-if="loading" class="flex justify-center items-center relative top-[30%]">
      <div class="loader"></div>
    </div>

    <!-- Show profile content when data is loaded -->
    <div v-else>
      <div class="flex flex-col items-center">
        <div class="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center">
          <img :src="profile.avatar" alt="Profile Avatar" class="rounded-full">
        </div>
        <span class="font-semibold mt-2">{{ profile.username }}</span>
        <editprofileComponent />
      </div>
      <div class="mt-6">
        <p><strong>{{ $t('profile.email') }} :</strong> {{ profile.email }}</p>
        <p><strong>{{ $t('profile.username') }} :</strong> {{ profile.username }}</p>
        <!-- <p><strong>{{ $t('profile.verified') }} :</strong> {{ profile.is_verify ? $t('profile.yes') : $t('profile.no') }}</p> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import editprofileComponent from './editprofile.component.vue';
import { ref, onMounted } from 'vue';
import axios from '@/services/axios';

const profile = ref({
  email: '',
  username: '',
  avatar: '',
});

const loading = ref(true); // Add loading state

onMounted(async () => {
  try {
    const response = await axios.get('/auth-me/'); // Fetch profile data
    profile.value = response.data;
  } catch (error) {
    console.error('Error fetching profile data:', error);
  } finally {
    loading.value = false; // Set loading to false after data is fetched
  }
});
</script>

<style scoped>
.loader {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
