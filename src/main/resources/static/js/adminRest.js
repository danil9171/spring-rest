document.addEventListener('DOMContentLoaded', async () => {

    const usersTableBody = document.getElementById('usersTableBody');
    const addUserForm = document.getElementById('addUserForm');
    const editUserModal = new bootstrap.Modal(document.getElementById('editUserModal'));
    const deleteUserModal = new bootstrap.Modal(document.getElementById('deleteUserModal'));

    let rolesList = [];

    // ====================== Загрузка текущего пользователя ======================
    async function loadCurrentUser() {
        try {
            const response = await fetch('/api/user/me');
            if (!response.ok) throw new Error('Ошибка загрузки текущего пользователя');

            const user = await response.json();
            document.getElementById('currentUserEmail').textContent = user.email;
            document.getElementById('currentUserRoles').textContent = user.roles.join(', ');
        } catch (error) {
            console.error(error);
            document.getElementById('currentUserEmail').textContent = 'Неизвестный пользователь';
            document.getElementById('currentUserRoles').textContent = '';
        }
    }

    // ====================== Загрузка ролей ======================
    async function loadRoles() {
        try {
            const response = await fetch('/api/admin/roles');
            if (!response.ok) throw new Error('Ошибка загрузки ролей');
            rolesList = await response.json();

            const addSelect = document.getElementById('addUserRoles');
            const editSelect = document.getElementById('editUserRoles');

            [addSelect, editSelect].forEach(select => {
                select.innerHTML = '';
                rolesList.forEach(role => {
                    const option = document.createElement('option');
                    option.value = role.id;
                    option.textContent = role.name.replace('ROLE_', '');
                    select.appendChild(option);
                });
            });
        } catch (error) {
            console.error(error);
        }
    }

    // ====================== Загрузка пользователей ======================
    async function loadUsers() {
        try {
            const response = await fetch('/api/admin/users');
            if (!response.ok) throw new Error('Ошибка загрузки пользователей');
            const users = await response.json();

            usersTableBody.innerHTML = '';
            users.forEach(user => {
                const rolesText = user.roles.join(', '); // DTO возвращает массив имен

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.surname}</td>
                    <td>${user.age}</td>
                    <td>${user.email}</td>
                    <td>${rolesText}</td>
                    <td><button class="btn btn-primary btn-sm edit-btn" data-id="${user.id}">Edit</button></td>
                    <td><button class="btn btn-danger btn-sm delete-btn" data-id="${user.id}" data-name="${user.name}">Delete</button></td>
                `;
                usersTableBody.appendChild(tr);
            });

            attachEditDeleteEvents();
        } catch (error) {
            console.error(error);
            usersTableBody.innerHTML = `<tr><td colspan="8" class="text-danger">Ошибка загрузки пользователей</td></tr>`;
        }
    }

    // ====================== Обработка кнопок редактирования и удаления ======================
    function attachEditDeleteEvents() {
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', async () => {
                const id = button.getAttribute('data-id');
                const response = await fetch('/api/admin/users');
                const users = await response.json();
                const user = users.find(u => u.id == id);

                const form = document.getElementById('editUserForm');
                form.elements['id'].value = user.id;
                form.elements['name'].value = user.name;
                form.elements['surname'].value = user.surname;
                form.elements['age'].value = user.age;
                form.elements['email'].value = user.email;
                form.elements['password'].value = '';

                const rolesSelect = form.elements['roles'];
                Array.from(rolesSelect.options).forEach(option => {
                    option.selected = user.roles.some(rName => rName === option.textContent);
                });

                editUserModal.show();
            });
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', () => {
                const id = button.getAttribute('data-id');
                const name = button.getAttribute('data-name');
                const form = document.getElementById('deleteUserForm');
                form.elements['id'].value = id;
                document.getElementById('deleteUserName').textContent = name;
                deleteUserModal.show();
            });
        });
    }

    // ====================== Добавление пользователя ======================
    addUserForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(addUserForm);
        const roleIds = Array.from(formData.getAll('roles')).map(id => parseInt(id));

        const userDto = {
            name: formData.get('name'),
            surname: formData.get('surname'),
            age: parseInt(formData.get('age')),
            email: formData.get('email'),
            password: formData.get('password'),
            roleIds: roleIds // <-- поле DTO
        };

        try {
            const response = await fetch('/api/admin/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userDto)
            });
            if (!response.ok) throw new Error('Ошибка добавления пользователя');

            addUserForm.reset();
            await loadUsers();
        } catch (error) {
            console.error(error);
            alert('Ошибка при добавлении пользователя');
        }
    });

    // ====================== Редактирование пользователя ======================
    document.getElementById('editUserForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;

        const formData = new FormData(form);
        const id = formData.get('id');
        const roleIds = Array.from(formData.getAll('roles')).map(id => parseInt(id));

        const userDto = {
            name: formData.get('name'),
            surname: formData.get('surname'),
            age: parseInt(formData.get('age')),
            email: formData.get('email'),
            password: formData.get('password'),
            roleIds: roleIds
        };

        try {
            const response = await fetch(`/api/admin/users/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userDto)
            });
            if (!response.ok) throw new Error('Ошибка редактирования пользователя');

            editUserModal.hide();
            await loadUsers();
        } catch (error) {
            console.error(error);
            alert('Ошибка при редактировании пользователя');
        }
    });

    // ====================== Удаление пользователя ======================
    document.getElementById('deleteUserForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = e.target.elements['id'].value;

        try {
            const response = await fetch(`/api/admin/users/${id}`, {
                method: 'DELETE'
            });
            if (!response.ok) throw new Error('Ошибка удаления пользователя');

            deleteUserModal.hide();
            await loadUsers();
        } catch (error) {
            console.error(error);
            alert('Ошибка при удалении пользователя');
        }
    });

    // ====================== Инициализация ======================
    await loadCurrentUser();
    await loadRoles();
    await loadUsers();
});
