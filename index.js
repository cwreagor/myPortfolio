const myButton = document.getElementById('myButton');
const mediaQuery = window.matchMedia( '( min-width: 768px )' );
function handleTabletChange(e) {
     if (e.matches) {
        console.log('Media Query Matched!')
  }
}
mediaQuery.addListener(handleTabletChange)
handleTabletChange(mediaQuery)