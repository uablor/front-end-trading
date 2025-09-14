<template>
  <div class="header">
    <!-- Logo Section -->
    <div class="logo">
      <img src="../../assets/image/logo/R.png" alt="Logo" class="logo-icon" />
      <span class="logo-text">Trade</span>
    </div>

    <div class="user-section">

   
      <router-link to="/profile" class="user-avatar  mr-6 cursor-pointer" @click="toggleActive(2)">
        <img src="../../assets/image/Avatar/Aavatar.png" alt="User Avatar" />
      </router-link>
   
      <div class="w-[250px] h-[53px] mr-5">
        <navbarMoneyComponecnt />
      </div>
      <div class="icons">
        
         <LanguagesLogo />
        <!-- Notification Button -->
    <button
      type="button"
      class="mx-2 icon-button"
      :class="{ 'pointer-events-none opacity-50': isOpen }"
      @click="isOpen = true"
    >
      🔔
    </button>

    <!-- Off-Canvas Notification Panel -->
    <div
      v-if="isOpen"
      class="fixed top-0 end-0 transition-all duration-300 transform h-full max-w-xs w-full z-[10000] bg-white border-s shadow-lg"
    >
      <div class="flex justify-between items-center py-3 px-4 border-b">
        <h3 class="font-bold text-gray-800 w-full text-center">
          🔔 Notification
        </h3>
        <button
          type="button"
          class="size-8 inline-flex justify-center items-center gap-x-2 rounded-full border border-transparent bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-none"
          @click="isOpen = false"
        >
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
      </div>
    </div>
  </div>
  

</template>

<script setup>
import LanguagesLogo from '../Languages.logo.vue';
import { ref, onMounted, watch } from 'vue';
import axios from '../../services/axios';
import navbarMoneyComponecnt from './navbar.money.componecnt.vue';
const emit = defineEmits()
const dropdownActive = ref(false);
const checkboxSetting = ref(false);

const isOpen = ref(false);
const toggleDropdown12 = () => {
  dropdownActive.value = !dropdownActive.value;
};
const currentAccount = ref({
  type: 'Demo Account',
  balance: 1000,
});

const dropdownVisible = ref(false);

const setActiveTab = (index) => {
  activeTab.value = index;
};
import { useActiveIndexStore } from '../../stores/useActiveIndexStore';

const { setActiveIndex } = useActiveIndexStore();

const toggleActive = (index) => {
  setActiveIndex(index);
  emit('refresh-component-b')
};

const toggleDropdown = () => {
  dropdownVisible.value = !dropdownVisible.value;
};


const switchAccount = async (accountType) => {
  if (accountType === 'Real Account') {
    try {
      // เรียก API เพื่อดึงข้อมูลบัญชีจริง
      const response = await axios.get('wallet/'); // แก้ไข URL ให้ตรงกับ Backend ของคุณ
      const realAccountData = response.data

      if (realAccountData.results && realAccountData.results.length > 0) {
        const wallet = realAccountData.results[0]; // ดึงข้อมูลจาก array results
        currentAccount.value = {
          type: 'Real Account',
          balance: wallet.balance, // ดึงค่า balance จาก wallet
        };
      }
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการดึงข้อมูล Real Account:', error);
    }
  } else {
    // ตั้งค่าบัญชี Demo (ถ้าไม่จำเป็นต้องเรียก API)
    currentAccount.value = {
      type: 'Demo Account',
      balance: 1000,
    };
  }
  dropdownVisible.value = false; // ปิด Dropdown
};
onMounted(() => {
  const savedAccount = localStorage.getItem('currentAccount');
  if (savedAccount) {
    currentAccount.value = JSON.parse(savedAccount);
  }
});

watch(currentAccount, (newValue) => {
  localStorage.setItem('currentAccount', JSON.stringify(newValue));
});
</script>

<style scoped>
/* Header Styles */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #1f1f1f;
  padding: 10px 20px;
  color: antiquewhite;
  border-bottom: 2px solid #8811e9;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
}

.logo-icon {
  height: 30px;
  margin-right: 10px;
}

.logo-text {
  font-size: 25px;
  font-weight: bold;
  color: #ffffff;
}


/* User Section */
.user-section {
  display: flex;
  align-items: center;
}

.user-avatar img {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  margin-right: 10px;
  border: 2px solid #ff6700;
  transition: border 0.5s ease, transform 0.5s ease;
}

.user-avatar img:hover {
  border: 2px solid #a200ff !important;
  transform: scale(1.1);
}


.account-info {
  margin-right: 20px;
  background-color: #3f3f3f;
  border-radius: 10px;
  height: 50px;
  padding: 0px 10px;
  width: 150px;
}

.account-type {
  font-size: 12px;
  color: #fafafa;
  cursor: pointer;

}

.account-balance {
  font-size: 16px;
  font-weight: bold;
  color: #ff6700;
  text-align: center;
}

.dropdown {
  /* position: absolute; */
  background-color: #a7a2a2;
  padding: 10px;
  border-radius: 6px;
  margin-top: 5px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

.dropdown-item {
  padding: 5px 10px;
  color: white;
  cursor: pointer;
  transition: background-color 0.3s ease;

}

.dropdown-item:hover {
  background-color: #ff6700;
}

.dropdown-item.active {
  background-color: #7f3aec;
}

.icons {
  display: flex;
  gap: 10px;
}

.icon-button {
  background: none;
  border: none;
  color: #cccccc;
  font-size: 20px;
  cursor: pointer;
  transition: color 0.3s ease;
}

.icon-button:hover {
  color: white;
}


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

.dropdown-setting {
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
  z-index: 1000;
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
  content: '';
  position: absolute;
  top: 0.125rem;
  left: 1rem;
  width: 0.75rem;
  height: 0.75rem;
  background-color: white;
  border-radius: 50%;
}

.toggle-checkbox::after {
  content: '';
  position: absolute;
  top: 0.125rem;
  left: 0.125rem;
  width: 0.75rem;
  height: 0.75rem;
  background-color: white;
  border-radius: 50%;
  transition: left 0.2s ease;
}
</style>