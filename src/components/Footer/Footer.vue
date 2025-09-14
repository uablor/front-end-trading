<template>
  <footer class="bg-gray-900 text-white py-8 px-6">
    <!-- Top Section -->
    <div class="flex flex-wrap justify-between items-center border-b border-gray-700 pb-6 mb-6">
      <!-- Logo and Contact -->
      <div>
        <div class="flex items-center space-x-2">
          <img src="../../assets/image/logo/R.png" class="h-14" />

          <span class="text-lg font-bold">{{ $t('footer.title') }}</span>
       </div>
        <p class="text-gray-400 text-sm mt-2">&copy; 2024 Lucifer Trade. All rights reserved.</p>
        <p class="text-sm mt-1">
          Email:
          <a href="#" class="text-orange-500 hover:underline">
            Lucifer@gmail.com
          </a>
        </p>
      </div>

      <!-- License Info -->
      <div class="text-sm text-gray-400">

        <p>{{ $t('footer.license_info.licensed') }}</p>
        <p>{{ $t('footer.license_info.registered_since') }}</p>
        <p>{{ $t('footer.license_info.address') }}</p>
      </div>

      <!-- Help and Options -->
      <div class="text-right space-y-2 w-[300px]">
        <ul class="text-sm text-gray-400">
          <li><a href="#" class="hover:text-white">{{ $t('footer.help_options.help') }}</a></li>
          <li><a href="#" class="hover:text-white">{{ $t('footer.help_options.terms_of_use') }}</a></li>
          <li><a href="#" class="hover:text-white">{{ $t('footer.help_options.privacy_policy') }}</a></li>
          <li><a href="#" class="hover:text-white">{{ $t('footer.help_options.about_us') }}</a></li>
          <li><a href="#" class="hover:text-white">{{ $t('footer.help_options.how_to_register') }}</a></li>
        </ul>
        <div class="flex items-center mt-4 justify-between">
          <!-- Language Selector -->
          <div class="flex items-center space-x-2 text-gray-900 ">
            <Languages />
          </div>
          <!-- Dark Mode Toggle -->
          <div class="flex items-center space-x-2">
            <span>🌙</span>
            <select class="bg-gray-800 text-gray-400 rounded p-1">

              <option>{{ $t('footer.dark_mode') }}</option>
              <option>{{ $t('footer.light_mode') }}</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Disclaimer -->
    <div class="text-gray-500 text-xs text-center leading-6">

      <p>{{ $t('footer.risk_warning') }}</p>
      <p>{{ $t('footer.disclaimer') }}</p>

    </div>
  </footer>
</template>

<script setup>

import Languages from "../Languages.vue"
import { h } from 'vue';

</script>

<style scoped>
.gg{
  border: 2px solid red;
  z-index: 9999;
}
</style>