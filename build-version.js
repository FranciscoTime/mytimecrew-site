(function () {
  fetch('/app/version.json', { cache: 'no-store' })
    .then(function (response) {
      if (!response.ok) throw new Error('Version unavailable');
      return response.json();
    })
    .then(function (data) {
      if (!data) return;
      var build = String(data.build_number == null ? '' : data.build_number);
      var version = typeof data.version === 'string' ? data.version.trim() : '';
      if (!/^[1-9][0-9]*$/.test(build) || !version) return;

      document.querySelectorAll('[data-app-build]').forEach(function (el) {
        el.textContent = 'Build ' + build + ' · v' + version;
      });
      document.querySelectorAll('a[data-android-download]').forEach(function (link) {
        link.href = 'https://github.com/FranciscoTime/mytimecrew-site/releases/download/build' +
          build + '/MyTimeCrew-build' + build + '.apk';
      });
    })
    .catch(function () {});
})();
