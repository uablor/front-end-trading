<template>
    <button @click="openModal" class="mt-4 bg-gray-700 hover:bg-gray-600 text-sm px-4 py-2 rounded">
      {{ $t('profile.editProfilePicture') }}
    </button>
  
    <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div class="bg-gray-900 p-6 rounded-lg w-[500px] max-h-[600px] h-[650px] overflow-y-auto scrollbar-hidden">
        <div class="flex justify-between items-center mb-4">
          <div class="text-lg text-white font-semibold">{{ $t('profile.editProfile') }}</div>
          <button @click="closeModal" class="text-gray-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
  
        <div class="text-center mb-4 my-5">
          <img :src="profile.avatar || defaultAvatar" alt="Profile Picture" class="w-32 h-32 rounded-full mx-auto" />
          <input type="file" @change="uploadImage" class="mt-2 text-sm text-gray-400" />
        </div>
  
        <div class="mb-4">
          <label class="block text-gray-300 text-lg mb-2">{{ $t('profile.name') }}</label>
          <input v-model="profile.username" type="text" class="w-full p-2 bg-gray-800 text-white rounded" />
        </div>
  
        <div class="mb-4">
          <label class="block text-gray-300 text-lg mb-2">{{ $t('profile.email') }}</label>
          <input v-model="profile.email" type="email" class="w-full p-2 bg-gray-800 text-white rounded" />
        </div>
  
        <div class="text-center mt-6">
          <button @click="saveProfile" class="px-4 py-2 bg-purple-500 hover:bg-purple-950 text-white rounded">
            {{ $t('profile.save') }}
          </button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, onMounted } from "vue";
  import axios from '@/services/axios';
  
  const showModal = ref(false);
  const defaultAvatar = "https://via.placeholder.com/150";
  
  const profile = reactive({
    username: "",
    email: "",
    avatar: "",
  });
  
  const openModal = async () => {
    showModal.value = true;
    await loadProfile();
  };
  
  const closeModal = () => {
    showModal.value = false;
  };
  
  const loadProfile = async () => {
    try {
      const response = await axios.get("/auth-me/");
      Object.assign(profile, response.data);
    } catch (error) {
      console.error("Error fetching profile data:", error);
    }
  };
  
  const uploadImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        profile.avatar = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };
  
  const saveProfile = async () => {
    if (!profile.name || !profile.email) {
    //   return alert("Please fill in all fields.");
    }
    if (!profile.avatar) {
    //   return alert("Please upload a profile picture.");
    }
    try {
        await axios.put("update-user-me/", { username: profile.username, email: profile.email, avatar: profile.avatar });
        closeModal();

        console.log("Profile data saved:", profile);

    } catch (error) {
      console.error("Error saving profile data:", error);
    }
  };
  
  onMounted(loadProfile);
  </script>
  
  <style scoped>
  .scrollbar-hidden::-webkit-scrollbar {
    display: none;
  }
  
  .scrollbar-hidden {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  </style>
  