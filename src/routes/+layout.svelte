<script>

    import 'bootstrap/dist/css/bootstrap.min.css';
</script>

<nav class="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary">
    <div class="container-fluid">
        <a class="navbar-brand" href="/">ScreenStack</a>
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
                <a class="nav-link" href="/movies">Movies</a>
            </li>
        </ul>
    </div>
</nav>

<main>
    <slot />
</main>