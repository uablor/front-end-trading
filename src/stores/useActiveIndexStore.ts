
import { ref } from 'vue';

export const useActiveIndexStore = () => {
  const activeIndex = ref(localStorage.getItem('activeIndex') || 0);

  const setActiveIndex = (index:string) => {
    activeIndex.value = index;
    localStorage.setItem('activeIndex', index); // Sync to localStorage
  const kk = localStorage.getItem('activeIndex')
  console.log(kk,activeIndex.value );
  };

  return {
    activeIndex,
    setActiveIndex,
  };
};