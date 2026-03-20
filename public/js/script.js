document.addEventListener('DOMContentLoaded', function() {
    // 단축 URL 클립보드에 복사
    const copyButtons = document.querySelectorAll('.copy-btn');
    if (copyButtons.length > 0) {
        copyButtons.forEach(function(button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const url = this.getAttribute('data-url');
                
                navigator.clipboard.writeText(url).then(function() {
                    // 성공 메시지 표시
                    const originalText = button.textContent;
                    button.textContent = '복사됨!';
                    button.classList.add('btn-success');
                    button.classList.remove('btn-outline-primary');
                    
                    setTimeout(function() {
                        button.textContent = originalText;
                        button.classList.remove('btn-success');
                        button.classList.add('btn-outline-primary');
                    }, 2000);
                }).catch(function() {
                    alert('클립보드 복사에 실패했습니다.');
                });
            });
        });
    }
}); 