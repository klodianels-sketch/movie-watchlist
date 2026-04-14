<script>
    import MovieCard from '$lib/MovieCard.svelte';
    let { data } = $props(); 
</script>

<div class="bg-dark" style="min-height: 100vh;">
    <div class="container py-4">
        
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h1 class="text-white">Meine Watchlist</h1>
            <a href="/movies/create" class="btn btn-primary">
                + Neuen Film hinzufügen
            </a>
        </div>

        <p class="text-secondary fst-italic mb-4">Filmdaten aus MongoDB geladen</p> 
        
        <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
            {#each data.movies as movie}
                <MovieCard 
                    id={movie._id}
                    title={movie.title} 
                    year={movie.year} 
                    length={movie.length} 
                    poster={movie.poster || `https://picsum.photos/seed/${movie._id}/300/400`} 
                />
            {/each}
        </div>
    </div>
</div>