document.addEventListener('DOMContentLoaded', async () => {

    const tbody = document.getElementById('userInfoBody');

    // ====================== Загрузка текущего пользователя ======================
    async function loadCurrentUser() {
        try {
            const response = await fetch('/api/user/me');
            if (!response.ok) throw new Error('Ошибка загрузки текущего пользователя');

            const user = await response.json();

            // Обновляем header
            document.getElementById('currentUserEmail').textContent = user.email;
            document.getElementById('currentUserRoles').textContent = user.roles
                .map(r => r.name.replace('ROLE_', ''))
                .join(', ');

            // Заполняем таблицу
            const rolesText = user.roles.map(r => r.name.replace('ROLE_', '')).join(', ');
            tbody.innerHTML = `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.surname}</td>
                    <td>${user.age}</td>
                    <td>${user.email}</td>
                    <td>${rolesText}</td>
                </tr>
            `;
        } catch (error) {
            console.error(error);
            document.getElementById('currentUserEmail').textContent = 'Неизвестный пользователь';
            document.getElementById('currentUserRoles').textContent = '';
            tbody.innerHTML = `<tr><td colspan="6" class="text-danger">Ошибка загрузки информации о пользователе</td></tr>`;
        }
    }

    // ====================== Инициализация ======================
    await loadCurrentUser();
});
