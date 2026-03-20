interface BookingDetailsProps {
  booking: any;
  onUpdate: () => void;
}

export default function BookingDetails({ booking }: BookingDetailsProps) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-5">
        {[
          { label: 'Client', value: booking.user_profiles?.full_name },
          { label: 'Email', value: booking.user_profiles?.email },
          { label: 'Circuit', value: booking.circuits?.name },
          { label: 'Date de départ', value: new Date(booking.start_date).toLocaleDateString('fr-FR') },
          { label: 'Participants', value: booking.num_participants },
          { label: 'Prix Total', value: `${booking.total_price}€`, highlight: true },
        ].map(({ label, value, highlight }) => (
          <div key={label}>
            <p className="text-gray text-xs font-mono uppercase tracking-wider mb-1">{label}</p>
            <p className={`font-medium ${highlight ? 'text-forest font-serif text-lg font-bold' : 'text-foreground'}`}>{value}</p>
          </div>
        ))}
      </div>

      {booking.notes && (
        <div className="border-t border-border pt-4">
          <h3 className="font-serif font-semibold text-forest italic mb-2">Notes</h3>
          <p className="text-gray text-sm">{booking.notes}</p>
        </div>
      )}
    </div>
  );
}
