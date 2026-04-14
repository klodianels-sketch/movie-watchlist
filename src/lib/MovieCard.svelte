<script>
    let { id, title, year, length, poster } = $props();
</script>

<div class="col">
    <div class="card h-100 bg-dark text-white border-secondary">
        
        <a href="/movies/{id}">
            <img src={poster} class="card-img-top" alt={title} style="height: 400px; object-fit: cover; background-color: #222;" />
        </a>
        
        <div class="card-body">
            <a href="/movies/{id}" class="text-white text-decoration-none">
                <h5 class="card-title fw-bold">{title}</h5>
            </a>
            
            <p class="card-text mb-1 text-secondary">Jahr: {year}</p>
            <p class="card-text text-secondary">Dauer: {length}</p>
        </div>
        
    </div>
</div>