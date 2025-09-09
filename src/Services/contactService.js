const contacts = [
    {
        id: 1,
        name: 'Pedro',
        description: 'Solo vives una vez, pero no te olvides de mi',
        avatar: 'https://assets.goal.com/images/v3/bltd58c4d60ecd9275e/GOAL_-_Blank_WEB_-_Facebook_-_2023-06-13T135350.847.png?auto=webp&format=pjpg&width=3840&quality=60',
        last_connection: '15:23',
        connection_status: 'offline',
        messages: [
            {
                emisor: 'YO',
                hora: '23:10',
                id: 1,
                texto: 'Hola, estoy hablando con pepe?',
                status: 'visto'
            },
            {
                emisor: 'OTRO',
                hora: '23:11',
                id: 2,
                texto: 'Si, el que canta y baila',
                status: 'visto'
            },
            {
                emisor: 'YO',
                hora: '23:13',
                id: 1,
                texto: 'Todo esta bien',
                status: 'visto'
            }
        ]
    },
    {
        id: 2,
        name: 'Juan',
        description: 'Rie, ama y sueña',
        avatar: 'https://assets.goal.com/images/v3/bltd58c4d60ecd9275e/GOAL_-_Blank_WEB_-_Facebook_-_2023-06-13T135350.847.png?auto=webp&format=pjpg&width=3840&quality=60',
        last_connection: 'ahora',
        connection_status: 'online',
        messages: [
            {
                emisor: 'YO',
                hora: '23:10',
                id: 1,
                texto: 'Hola',
                status: 'visto'
            },
            {
                emisor: 'OTRO',
                hora: '23:11',
                id: 2,
                texto: 'Hola, que tal?',
                status: 'visto'
            },
            {
                emisor: 'YO',
                hora: '23:13',
                id: 1,
                texto: 'Todo esta bien',
                status: 'visto'
            }
        ]
    }
]

export const getContactList = () => {
    return contacts
}

export const getContactById = (contact_id) => {
    for (const contact of contacts) {
        if (Number(contact.id) === Number(contact_id)) {
            return contact
        }
    }
    return null
}