$(function () {

  $('.js-like').click(function () {

      const btn = $(this);
      const x_id = btn.data('x-id');
      const like_count_obj = btn.parent().find('.js-like-count');
      const heart_icon_obj = btn.find('img');
      const heart_icon_url = heart_icon_obj.attr('src');

      // Prevent double click while request is running
      if (btn.data('loading')) return;
      btn.data('loading', true);

      // Decide URL
      let url = '';
      if (heart_icon_url === JS_ICON_HEART_GRAY) {
          url = '/second/like/' + x_id + '/';
      } else {
          url = '/second/unlike/' + x_id + '/';
      }

      $.ajax({
          url: url,
          type: 'POST',
          headers: { 'X-CSRFToken': JS_CSRFTOKEN }
      })

      .done(function (data) {

          // ✅ Always use server value (correct way)
          like_count_obj.html(data.like_count);

          // Change icon
          if (url.includes('/like/')) {
              heart_icon_obj.attr('src', JS_ICON_HEART_BLUE);
          } else {
              heart_icon_obj.attr('src', JS_ICON_HEART_GRAY);
          }
      })

      .fail(function (err) {
          alert('Something went wrong');
          console.log(err);
      })

      .always(function () {
          // Allow clicking again
          btn.data('loading', false);
      });

  });

});