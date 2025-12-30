document.addEventListener('DOMContentLoaded', () => {
    const displayElement = document.getElementById('data-display');
    
    // 關鍵點：使用相對於 index.html 的路徑
    const relativePath = 'data/data.json'; 

    fetch(relativePath)
        .then(response => {
            // 確認伺服器回應成功 (HTTP 200 OK)
            if (!response.ok) {
                // 如果沒有運行伺服器，或檔案路徑錯誤，會拋出錯誤
                throw new Error(`HTTP 錯誤! 狀態: ${response.status}. 
                    請確認您已運行輕量級 Web 伺服器，例如 Python 的 http.server。`);
            }
            return response.json();
        })
        .then(data => {
            // ** JSON 資料處理和顯示邏輯 **

            if (!Array.isArray(data) || data.length === 0) {
                displayElement.innerHTML = '<p style="color: red;">JSON 檔案內容為空或格式不正確。</p>';
                return;
            }

            // 這裡可以放您上次範例中將 JSON 轉為表格的邏輯
            const headers = Object.keys(data[0]);
            let htmlContent = '<table><thead><tr>';
            headers.forEach(h => htmlContent += `<th>${h}</th>`);
            htmlContent += '</tr></thead><tbody>';
            data.forEach(item => {
                htmlContent += '<tr>';
                headers.forEach(h => htmlContent += `<td>${item[h] || ''}</td>`);
                htmlContent += '</tr>';
            });
            htmlContent += '</tbody></table>';

            displayElement.innerHTML = htmlContent;
        })
        .catch(error => {
            console.error('獲取資料時發生錯誤:', error);
            displayElement.innerHTML = `<p style="color: red;">載入資料失敗: ${error.message}</p>`;
        });
});