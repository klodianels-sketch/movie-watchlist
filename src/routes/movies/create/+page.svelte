<div class="bg-dark text-white" style="min-height: 100vh;">
    <div class="container py-5">
        <a href="/movies" class="btn btn-outline-light mb-4">&larr; Zurück</a>
        
        <h1 class="mb-4">Neuen Film hinzufügen</h1>

        <div class="card bg-secondary text-white p-4" style="max-width: 600px;">
            <form method="POST">
                <div class="mb-3">
                    <label for="title" class="form-label">Titel des Films</label>
                    <input type="text" name="title" id="title" class="form-control" placeholder="z.B. Barbie" required>
                </div>

                <div class="mb-3">
                    <label for="year" class="form-label">Erscheinungsjahr</label>
                    <input type="number" name="year" id="year" class="form-control" placeholder="2023" required>
                </div>

                <div class="mb-3">
                    <label for="length" class="form-label">Dauer (mit Einheit)</label>
                    <input type="text" name="length" id="length" class="form-control" placeholder="114 Minuten" required>
                </div>

                <div class="mb-3">
                    <label for="poster" class="form-label">Bild-URL (Optional)</label>
                    <input type="text" name="poster" id="poster" class="form-control" placeholder="https://...">
                </div>

                <button type="submit" class="btn btn-primary w-100">Film speichern</button>
            </form>
        </div>
    </div>
</div>