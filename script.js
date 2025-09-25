const users = [
    {
        name: "Alice",
        pic: "https://images.unsplash.com/photo-1758513305697-8be64c4817a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8",
        bio: "Loves hiking and outdoor adventures."
    },
    {
        name: "Bob",
        pic: "https://images.unsplash.com/photo-1741732311869-098397c9d19c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8",
        bio: "Coffee enthusiast and bookworm."
    },
    {
        name: "Charlie",
        pic: "https://images.unsplash.com/photo-1758654307777-58463b34b4df?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzNXx8fGVufDB8fHx8fA%3D%3D",
        bio: "Tech geek and aspiring developer."
    },
    {
        name: "Diana",
        pic: "https://images.unsplash.com/photo-1757482270431-a17f90bad2ce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzOHx8fGVufDB8fHx8fA%3D%3D",
        bio: "Enjoys painting and creative arts."
    },
    {
        name: "Ethan",
        pic: "https://images.unsplash.com/photo-1742201408485-66d021d2003e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0N3x8fGVufDB8fHx8fA%3D%3D",
        bio: "Fitness freak and loves morning runs."
    },
    {
        name: "Fiona",
        pic: "https://images.unsplash.com/photo-1746023841657-e5cd7cc90d2c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D",
        bio: "Traveler who dreams to explore the world."
    },
    {
        name: "George",
        pic: "https://images.unsplash.com/photo-1741715661559-6149723ea89a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1MHx8fGVufDB8fHx8fA%3D%3D",
        bio: "Music producer and guitar player."
    },
    {
        name: "Hannah",
        pic: "https://images.unsplash.com/photo-1755398104195-294a494782e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2N3x8fGVufDB8fHx8fA%3D%3D",
        bio: "Loves baking and sharing recipes."
    },
    {
        name: "Ian",
        pic: "https://images.unsplash.com/photo-1758366278217-0d58bf8c7107?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3Mnx8fGVufDB8fHx8fA%3D%3D",
        bio: "Photographer capturing life’s moments."
    },
    {
        name: "Julia",
        pic: "https://images.unsplash.com/photo-1755867395694-97a254aaa314?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4MXx8fGVufDB8fHx8fA%3D%3D",
        bio: "Nature lover and yoga practitioner."
    }
];


// create a card element

let all_cards = document.querySelector('.all-cards');

function showUsers(arr) {

    if (arr.length === 0) {
        let msg = document.createElement('h2');
        msg.classList.add(
            'text-2xl', 'font-semibold', 'text-gray-600', 'text-center', 'w-full', 'mt-10'
        );
        msg.textContent = "No users found";
        all_cards.appendChild(msg);
    } else {
        arr.forEach(function (user) {
            let card = document.createElement('div');
            card.classList.add('card', 'relative', 'w-52', 'h-80', 'rounded-2xl', 'overflow-hidden', 'shadow-2xl');

            let img = document.createElement('img');
            img.classList.add('bg-img', 'w-full', 'h-full', 'object-cover');
            img.src = user.pic;

            let blurredLayer = document.createElement('div');
            blurredLayer.classList.add('blurred-layer', 'absolute', 'inset-0', 'bg-black/40');

            let content = document.createElement('div');
            content.classList.add('content', 'absolute', 'bottom-5', 'left-5', 'text-white', 'z-10');

            let name = document.createElement('h3');
            name.classList.add('text-sm', 'font-semibold');
            name.textContent = user.name;

            let bio = document.createElement('p');
            bio.classList.add('text-xs', 'text-gray-300');
            bio.textContent = user.bio;

            content.appendChild(name);
            content.appendChild(bio);

            card.appendChild(img);
            card.appendChild(blurredLayer);
            card.appendChild(content);
            all_cards.appendChild(card);
        });
    }
}

showUsers(users);

const inp = document.querySelector('.inp');
inp.addEventListener('input', function () {
    let newusers = users.filter((user) =>
        user.name.toLowerCase().includes(inp.value.toLowerCase())
    );
    all_cards.innerHTML = '';
    showUsers(newusers);
});
