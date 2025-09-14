<template>
  <div class="icons">
    <!-- Settings Dropdown -->
    <div class="dropdown">
      <button class="icon-button" @click="toggleDropdown">⚙️</button>
      <div v-if="dropdownActive" class="dropdown-menu mt-5">
        <!-- Language Selection -->
        <div class="flex justify-between items-center space-x-2">
          <span class="mr-2">Language</span>
          <select class="bg-gray-800 text-gray-400 rounded p-1">
            <option value="en">English</option>
            <option value="th">Thai</option>
            <option value="lo">Laos</option>
          </select>
        </div>
        <!-- Checkbox Option (example for toggling some setting) -->
        <div class="flex justify-between items-center space-x-2">
          <span>Some Setting</span>
          <input type="checkbox" class="toggle-checkbox" v-model="checkboxSetting" />
        </div>
        <!-- Theme Toggle -->
        <div class="flex justify-between items-center space-x-2">
          <span>Theme</span>
          <select class="bg-gray-800 text-gray-400 rounded p-1">
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </div>


      </div>
    </div>

      <button type="button" class=" disabled:pointer-events-none" aria-haspopup="dialog" aria-expanded="false" aria-controls="hs-offcanvas-right" data-hs-overlay="#hs-offcanvas-right">
        🔔
</button>

  </div>


<div id="hs-offcanvas-right" class="hs-overlay hs-overlay-open:translate-x-0 hidden translate-x-full fixed top-0 end-0 transition-all duration-300 transform h-full max-w-xs w-full z-[80] bg-white border-s" role="dialog" tabindex="-1" aria-labelledby="hs-offcanvas-right-label">
  <div class="flex justify-between items-center py-3 px-4 border-b">
    <h3 id="hs-offcanvas-right-label" class="font-bold text-gray-800">
      🔔 Notification
    </h3>
    <button type="button" class="size-8 inline-flex justify-center items-center gap-x-2 rounded-full border border-transparent bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-none focus:bg-gray-200 disabled:opacity-50 disabled:pointer-events-none" aria-label="Close" data-hs-overlay="#hs-offcanvas-right">
      <span class="sr-only">Close</span>
      <svg class="shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 6 6 18"></path>
        <path d="m6 6 12 12"></path>
      </svg>
    </button>
  </div>
  <div class="p-4">
    <p class="text-gray-800">
      Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.
    </p>
  </div>
</div>


</template>

<script setup lang="ts">
import { ref } from 'vue';

const dropdownActive = ref(false);
const checkboxSetting = ref(false);


const toggleDropdown = () => {
  dropdownActive.value = !dropdownActive.value;
};

</script>

<style scoped>
.icons {
  display: flex;
  justify-content: center;
  align-items: center;
}

.icon-button {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
  margin-right: 10px;
  height: 30px;
}

.dropdown {
  position: relative;
  background-color: #252222;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: #e7dede;
  border: 1px solid #ccc;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 300px;
  border-radius: 5px;
}

.dropdown-menu button:hover {
  background-color: #f0f0f0;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

.logo {
  display: flex;
  align-items: center;
}

.logo-img {
  height: 40px;
  margin-right: 10px;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: bold;
}

/* Add dark mode styles */
.dark {
  background-color: #333;
  color: white;
}
</style>
