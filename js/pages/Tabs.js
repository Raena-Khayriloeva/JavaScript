function Tabs() {

  function tabHandler(event) {
    var tabs = document.querySelectorAll('.content-tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.remove('active');
    }

    event.target.classList.add('active');
    var contents = document.querySelectorAll('.content');
    for (var i = 0; i < contents.length; i++) {
      contents[i].classList.add('hide');
    }
    var contentId = event.target.dataset.contentId;
    document.getElementById(contentId).classList.remove('hide');
  }

  this.init = function () {
    var tabs = document.querySelectorAll('.content-tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', tabHandler);
    }
  }
}
