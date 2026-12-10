function registerHoverEvent(wrapper, button) {
    wrapper.addEventListener('mouseenter', function () {
        button.classList.remove("hidden");
    });
    wrapper.addEventListener('mouseleave', function () {
        button.classList.add("hidden");
    });
}

function registerTouchedEvent(pre, button) {
    pre.addEventListener("touchend", function () {
        if (button.classList.contains("hidden")) {
            button.classList.remove("hidden");
        } else {
            button.classList.add("hidden");
        }
    });
}

function registerClipboard(button, code_block) {
    button.addEventListener('click', async function () {
        try {
            await navigator.clipboard.writeText(code_block.innerText);
            button.blur();
            button.innerText = 'Copied!';
            setTimeout(function () {
                button.innerText = 'Copy';
            }, 2000);
        } catch (e) {
            button.innerText = 'Error';
        }
    });
}

window.addEventListener("DOMContentLoaded", function () {
    // Handle template-generated copy buttons in code-block-header
    document.querySelectorAll('.code-block-copy').forEach(function (button) {
        var codeBlock = button.closest('.code-block');
        var code = codeBlock.querySelector('code');
        if (!code) return;

        var originalHTML = button.innerHTML;
        var checkHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        button.addEventListener('click', async function () {
            try {
                await navigator.clipboard.writeText(code.innerText);
                button.classList.add('blurring');
                setTimeout(function () {
                    button.innerHTML = checkHTML;
                    button.classList.remove('blurring');
                }, 150);
                setTimeout(function () {
                    button.classList.add('blurring');
                    setTimeout(function () {
                        button.innerHTML = originalHTML;
                        button.classList.remove('blurring');
                    }, 150);
                }, 2000);
            } catch (e) {
                button.innerHTML = 'Error';
            }
        });
    });

    // Fallback: dynamically add copy buttons for code blocks without headers
    document.querySelectorAll('pre:not(.emgithub-pre) > code').forEach((code_block) => {
        if (code_block.closest('.code-block') && code_block.closest('.code-block').querySelector('.code-block-header')) {
            return;
        }

        var button = document.createElement('span');
        button.className = 'copy-code-button hidden';
        button.type = 'button';
        button.innerText = 'Copy';

        var pre = code_block.parentNode;
        if (pre.parentNode.classList.contains('highlight')) {
            var highlight = pre.parentNode;
            highlight.appendChild(button);
            registerHoverEvent(highlight, button);
            registerTouchedEvent(pre, button);
            registerClipboard(button, code_block);
        } else if (pre.parentNode.tagName === "TD") {
            var td = pre.parentNode;
            var tr = td.parentNode;
            if (td === tr.firstChild) {
                return;
            }
            var highlight = pre.parentNode;
            while (!highlight.classList.contains('highlight') && highlight.tagName !== 'BODY') {
                highlight = highlight.parentNode;
            }
            if (highlight.tagName !== 'BODY') {
                highlight.appendChild(button);
                registerHoverEvent(highlight, button);
                registerTouchedEvent(pre, button);
                registerClipboard(button, code_block);
            }
        } else {
            var wrapper = document.createElement('div');
            wrapper.style = "position: relative;"
            pre.parentNode.insertBefore(wrapper, pre);
            wrapper.appendChild(pre);
            wrapper.appendChild(button);
            registerHoverEvent(wrapper, button);
            registerTouchedEvent(pre, button);
            registerClipboard(button, code_block);
        }
    });
});
