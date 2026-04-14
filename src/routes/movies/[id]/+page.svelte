<script>

    let { data } = $props(); 
</script>

<div class="bg-dark text-light" style="min-height: 100vh;">
    <div class="container py-5">
        
        <a href="/movies" class="btn btn-outline-light mb-4">
            &larr; Zurück zur Übersicht
        </a>

        {#if data.movie}
            <div class="row">
                <div class="col-md-4 mb-4">
                    <img 
                        src={data.movie.poster || '/images/placeholder.jpg'} 
                        class="img-fluid rounded" 
                        alt={data.movie.title}
                    >
                </div>
                <div class="col-md-8">
                    <h1 class="display-4 fw-bold">{data.movie.title}</h1>
                    <hr class="border-secondary">
                    
                    <h4 class="text-secondary mt-4">Details</h4>
                    <ul class="list-group list-group-flush bg-transparent">
                        <li class="list-group-item bg-transparent text-light border-secondary px-0">
                            <strong>Erscheinungsjahr:</strong> {data.movie.year}
                        </li>
                        <li class="list-group-item bg-transparent text-light border-secondary px-0">
                            <strong>Länge:</strong> {data.movie.length}
                        </li>
                        {#if data.movie.actors && data.movie.actors.length > 0}
                            <li class="list-group-item bg-transparent text-light border-secondary px-0">
                                <strong>Schauspieler:</strong> {data.movie.actors.join(', ')}
                            </li>
                        {/if}
                    </ul>
                </div>
            </div>
        {:else}
            <div class="alert alert-danger">
                Film nicht gefunden!
            </div>
        {/if}

    </div>
</div>