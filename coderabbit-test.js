// CodeRabbit review check - test file only, not used by the app.
// This pull request exists only to see CodeRabbit review a change; it is closed without merging.

function totalPrice(items) {
    let total = 0;
    for (var i = 0; i <= items.length; i++) {
          total += items[i].price;
    }
    return total;
}
