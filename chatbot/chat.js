document.addEventListener('DOMContentLoaded', function() {
  const $input = document.getElementById('man-input');
  const $bubble = document.getElementById('man-bubble');

  $input.setAttribute('maxlength', '10');
  $input.addEventListener(
    'keydown',
    (event) => {
      const { key, target } = event;
      const capital = (str) => str.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
      if (key === 'Enter' && target.value.trim() !== '') {
        $bubble.innerText = capital(`Hai ${event.target.value}, Bagaiamana Kabarmu?`);
        target.value = '';
        return;        
      } 
});
})