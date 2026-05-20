$(function () {
  var $feedbackForm = $("#feedbackForm");

  function openPopup($popup) {
    $popup.show();
    $popup
      .find(".popup")
      .css({ opacity: 0, marginTop: "10vh" })
      .animate({ opacity: 1, marginTop: "12vh" }, 180);
  }

  function closePopup($popup) {
    $popup.hide();
  }

  function setFieldState($field, isValid, message) {
    var $wrapper = $field.closest(".form-field");
    $wrapper.removeClass("is-valid is-invalid");
    $wrapper.addClass(isValid ? "is-valid" : "is-invalid");
    $wrapper.find(".field-message").text(message);
  }

  function validateName() {
    var $field = $("#name");
    var isValid = $.trim($field.val()).length >= 2;
    setFieldState($field, isValid, isValid ? "Name looks good." : "Enter at least 2 characters.");
    return isValid;
  }

  function validateEmail() {
    var $field = $("#email");
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var isValid = pattern.test($.trim($field.val()));
    setFieldState($field, isValid, isValid ? "Email looks correct." : "Enter a valid email address.");
    return isValid;
  }

  function validateMessage() {
    var $field = $("#message");
    var isValid = $.trim($field.val()).length >= 10;
    setFieldState($field, isValid, isValid ? "Message is detailed enough." : "Enter at least 10 characters.");
    return isValid;
  }

  function validatePassword() {
    var $field = $("#password");
    var isValid = $field.val().length >= 6;
    setFieldState($field, isValid, isValid ? "Password is valid." : "Password must be at least 6 characters.");
    return isValid;
  }

  function validateConfirmPassword() {
    var $field = $("#confirmPassword");
    var password = $("#password").val();
    var isValid = $field.val().length > 0 && $field.val() === password;
    setFieldState($field, isValid, isValid ? "Passwords match." : "Passwords must match.");
    return isValid;
  }

  if ($feedbackForm.length) {
    $("#name").on("input blur", validateName);
    $("#email").on("input blur", validateEmail);
    $("#message").on("input blur", validateMessage);
    $("#password").on("input blur", function () {
      validatePassword();
      validateConfirmPassword();
    });
    $("#confirmPassword").on("input blur", validateConfirmPassword);

    $feedbackForm.on("submit", function (event) {
      event.preventDefault();
      var formIsValid =
        validateName() &&
        validateEmail() &&
        validateMessage() &&
        validatePassword() &&
        validateConfirmPassword();

      if (formIsValid) {
        openPopup($("#successPopup"));
        this.reset();
        $(".form-field").removeClass("is-valid is-invalid");
        $(".field-message").text("");
      }
    });
  }

  $(".popup-close, .popup-ok").on("click", function () {
    closePopup($(this).closest(".popup-overlay"));
  });

  $(".popup-overlay").on("click", function (event) {
    if (event.target === this) {
      closePopup($(this));
    }
  });

  $(".menu-detail").on("click", function () {
    $("#menuPopupTitle").text($(this).data("title"));
    $("#menuPopupText").text($(this).data("description"));
    openPopup($("#menuPopup"));
  });

  $(".filter-toolbar button").on("click", function () {
    var category = $(this).data("filter");
    var $items = $(".gallery-item");

    $(".filter-toolbar button").removeClass("active");
    $(this).addClass("active");

    if (category === "all") {
      $items.stop(true, true).fadeIn(250);
      return;
    }

    $items
      .filter(function () {
        return $(this).data("category") !== category;
      })
      .stop(true, true)
      .fadeOut(200);

    $items
      .filter(function () {
        return $(this).data("category") === category;
      })
      .stop(true, true)
      .delay(120)
      .fadeIn(260);
  });

  var $menuTableBody = $("#menuTableBody");

  if ($menuTableBody.length) {
    var storageKey = "saveCoffeeMenuItems";
    var deleteTargetId = null;
    var defaultMenuItems = [
      { id: 1, category: "Coffee", name: "Espresso", size: "30 ml", price: 890 },
      { id: 2, category: "Coffee", name: "Cappuccino", size: "250 ml", price: 1000 },
      { id: 3, category: "Coffee", name: "Vanilla raf coffee", size: "300 ml", price: 1100 },
      { id: 4, category: "Tea", name: "Sea buckthorn tea", size: "400 ml", price: 600 },
      { id: 5, category: "Desserts", name: "Classic cheesecake", size: "120 g", price: 2000 },
      { id: 6, category: "Sandwiches", name: "Turkey sandwich", size: "180 g", price: 1700 }
    ];
    var menuItems = [];
    var nextId = 7;

    function loadMenuItems() {
      var saved = localStorage.getItem(storageKey);
      if (saved) {
        try {
          var parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length) {
            menuItems = parsed;
            nextId =
              menuItems.reduce(function (max, item) {
                return item.id > max ? item.id : max;
              }, 0) + 1;
            return;
          }
        } catch (error) {
          menuItems = defaultMenuItems.slice();
        }
      }
      menuItems = defaultMenuItems.slice();
      saveMenuItems();
    }

    function saveMenuItems() {
      localStorage.setItem(storageKey, JSON.stringify(menuItems));
    }

    function formatPrice(value) {
      return value + " KZT";
    }

    function getSearchQuery() {
      return $.trim($("#menuSearch").val()).toLowerCase();
    }

    function getSortValue() {
      return $("#menuSort").val();
    }

    function compareItems(a, b, sortValue) {
      var parts = sortValue.split("-");
      var field = parts[0];
      var direction = parts[1] === "desc" ? -1 : 1;

      if (field === "price") {
        return (a.price - b.price) * direction;
      }

      var valueA = String(a[field]).toLowerCase();
      var valueB = String(b[field]).toLowerCase();
      if (valueA < valueB) {
        return -1 * direction;
      }
      if (valueA > valueB) {
        return 1 * direction;
      }
      return 0;
    }

    function getFilteredSortedItems() {
      var query = getSearchQuery();
      var sortValue = getSortValue();
      var filtered = menuItems.filter(function (item) {
        if (!query) {
          return true;
        }
        var haystack = (
          item.category +
          " " +
          item.name +
          " " +
          item.size +
          " " +
          item.price
        ).toLowerCase();
        return haystack.indexOf(query) !== -1;
      });
      return filtered.slice().sort(function (a, b) {
        return compareItems(a, b, sortValue);
      });
    }

    function buildRow(item) {
      var $row = $("<tr></tr>").attr("data-id", item.id);
      $row.append($("<td></td>").text(item.category));
      $row.append($("<td></td>").text(item.name));
      $row.append($("<td></td>").text(item.size));
      $row.append($("<td></td>").text(formatPrice(item.price)));
      var $actions = $("<td class='table-actions'></td>");
      $actions.append(
        $("<button></button>")
          .attr({ type: "button", class: "text-button edit-item" })
          .text("Edit")
      );
      $actions.append(
        $("<button></button>")
          .attr({ type: "button", class: "text-button delete-item" })
          .text("Delete")
      );
      $row.append($actions);
      return $row;
    }

    function renderMenuTable(animateNewId) {
      var items = getFilteredSortedItems();
      $menuTableBody.empty();

      if (!items.length) {
        $("#menuEmptyState").show();
        return;
      }

      $("#menuEmptyState").hide();

      items.forEach(function (item) {
        var $row = buildRow(item);
        if (animateNewId && item.id === animateNewId) {
          $row.hide();
        }
        $menuTableBody.append($row);
        if (animateNewId && item.id === animateNewId) {
          $row.slideDown(320);
        }
      });
    }

    function setModalFieldState($field, isValid, message) {
      var $wrapper = $field.closest(".form-field");
      $wrapper.removeClass("is-valid is-invalid");
      $wrapper.addClass(isValid ? "is-valid" : "is-invalid");
      $wrapper.find(".field-message").text(message);
    }

    function validateMenuCategory() {
      var $field = $("#menuItemCategory");
      var isValid = $.trim($field.val()).length > 0;
      setModalFieldState(
        $field,
        isValid,
        isValid ? "Category selected." : "Choose a category."
      );
      return isValid;
    }

    function validateMenuName() {
      var $field = $("#menuItemName");
      var isValid = $.trim($field.val()).length >= 2;
      setModalFieldState(
        $field,
        isValid,
        isValid ? "Name looks good." : "Enter at least 2 characters."
      );
      return isValid;
    }

    function validateMenuSize() {
      var $field = $("#menuItemSize");
      var isValid = $.trim($field.val()).length >= 2;
      setModalFieldState(
        $field,
        isValid,
        isValid ? "Size looks good." : "Enter size or weight."
      );
      return isValid;
    }

    function validateMenuPrice() {
      var $field = $("#menuItemPrice");
      var price = Number($field.val());
      var isValid = !isNaN(price) && price > 0;
      setModalFieldState(
        $field,
        isValid,
        isValid ? "Price is valid." : "Enter a price greater than 0."
      );
      return isValid;
    }

    function resetMenuForm() {
      $("#menuItemForm")[0].reset();
      $("#menuItemId").val("");
      $("#menuItemModalTitle").text("Add menu item");
      $("#menuItemForm .form-field").removeClass("is-valid is-invalid");
      $("#menuItemForm .field-message").text("");
    }

    function openMenuItemModal(mode, item) {
      resetMenuForm();
      if (mode === "edit" && item) {
        $("#menuItemModalTitle").text("Edit menu item");
        $("#menuItemId").val(item.id);
        $("#menuItemCategory").val(item.category);
        $("#menuItemName").val(item.name);
        $("#menuItemSize").val(item.size);
        $("#menuItemPrice").val(item.price);
      }
      openPopup($("#menuItemModal"));
    }

    function findItemById(id) {
      return menuItems.find(function (item) {
        return item.id === id;
      });
    }

    loadMenuItems();
    renderMenuTable();

    $("#menuSearch").on("input", function () {
      renderMenuTable();
    });

    $("#menuSort").on("change", function () {
      renderMenuTable();
    });

    $("#menuCrudTable thead th[data-sort]").on("click", function () {
      var field = $(this).data("sort");
      var current = getSortValue();
      var ascending = field + "-asc";
      var descending = field + "-desc";
      $("#menuSort").val(current === ascending ? descending : ascending);
      renderMenuTable();
    });

    $("#addMenuItem").on("click", function () {
      openMenuItemModal("add");
    });

    $("#menuItemCancel").on("click", function () {
      closePopup($("#menuItemModal"));
    });

    $("#menuItemCategory").on("change blur", validateMenuCategory);
    $("#menuItemName").on("input blur", validateMenuName);
    $("#menuItemSize").on("input blur", validateMenuSize);
    $("#menuItemPrice").on("input blur", validateMenuPrice);

    $("#menuItemForm").on("submit", function (event) {
      event.preventDefault();
      var isValid =
        validateMenuCategory() &&
        validateMenuName() &&
        validateMenuSize() &&
        validateMenuPrice();

      if (!isValid) {
        return;
      }

      var payload = {
        category: $("#menuItemCategory").val(),
        name: $.trim($("#menuItemName").val()),
        size: $.trim($("#menuItemSize").val()),
        price: Number($("#menuItemPrice").val())
      };

      var editId = Number($("#menuItemId").val());
      var createdId = null;

      if (editId) {
        menuItems = menuItems.map(function (item) {
          if (item.id === editId) {
            return $.extend({}, item, payload);
          }
          return item;
        });
      } else {
        createdId = nextId;
        nextId += 1;
        menuItems.push($.extend({ id: createdId }, payload));
      }

      saveMenuItems();
      closePopup($("#menuItemModal"));
      renderMenuTable(createdId);
    });

    $menuTableBody.on("click", ".edit-item", function () {
      var id = Number($(this).closest("tr").data("id"));
      var item = findItemById(id);
      if (item) {
        openMenuItemModal("edit", item);
      }
    });

    $menuTableBody.on("click", ".delete-item", function () {
      var id = Number($(this).closest("tr").data("id"));
      var item = findItemById(id);
      if (!item) {
        return;
      }
      deleteTargetId = id;
      $("#deleteConfirmText").text(
        'Are you sure you want to delete "' + item.name + '" from the menu?'
      );
      openPopup($("#deleteConfirmModal"));
    });

    function closeDeleteModal() {
      deleteTargetId = null;
      closePopup($("#deleteConfirmModal"));
    }

    $("#deleteConfirmModal .popup-close, #cancelDeleteBtn").on("click", closeDeleteModal);

    $("#deleteConfirmModal").on("click", function (event) {
      if (event.target === this) {
        closeDeleteModal();
      }
    });

    $("#confirmDeleteBtn").on("click", function () {
      if (!deleteTargetId) {
        return;
      }
      var $row = $menuTableBody.find('tr[data-id="' + deleteTargetId + '"]');
      $row.fadeOut(280, function () {
        menuItems = menuItems.filter(function (item) {
          return item.id !== deleteTargetId;
        });
        saveMenuItems();
        deleteTargetId = null;
        closePopup($("#deleteConfirmModal"));
        renderMenuTable();
      });
    });
  }
});
