function Reviews() {
    const reviews = [
        {
            name: 'Hugo M.',
            rating: 5,
            comment: 'Me encanta su diseño y lo cómodo que resulta para llevarlo durante todo el día.',
        },
        {
            name: 'Carlos P.',
            rating: 4,
            comment: 'Muy útil para controlar mi actividad diaria. La pantalla se ve genial.',
        },
        {
            name: 'Alex M.',
            rating: 5,
            comment: 'Un smartwatch elegante y práctico. La batería cumple perfectamente con mis necesidades.',
        }
    ]

    return (
        <section id="opiniones" className="mt-20">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Opiniones de clientes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {reviews.map((review) => (
                    <article key={review.name} className="bg-white rounded-2xl shadow-sm p-6">
                        <div className="text-yellow-400 text-lg mb-3">
                            {'★'.repeat(review.rating)}
                            <span className="text-slate-300">{'★'.repeat(5 - review.rating)}</span>
                        </div>
                        <p className="text-slate-600 leading-relaxed mb-5">"{review.comment}"</p>
                        <p className="font-semibold text-slate-900">{review.name}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Reviews
