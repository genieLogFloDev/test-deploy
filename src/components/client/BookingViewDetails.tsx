import { Button } from '@/components/ui/button';

interface BookingViewDetailsProps {
  booking: any;
  onCancel: () => void;
}

export default function BookingViewDetails({ booking, onCancel }: BookingViewDetailsProps) {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-5">
        {[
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

      {booking.status === 'pending' && (
        <div className="border-t border-border pt-4">
          <Button variant="destructive" className="w-full" onClick={onCancel}>
            Annuler la réservation
          </Button>
        </div>
      )}
    </div>
  );
}
