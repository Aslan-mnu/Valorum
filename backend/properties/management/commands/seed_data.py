from django.core.management.base import BaseCommand
from properties.models import Property
from vehicles.models import Vehicle
from accounts.models import User
import random

COUNTRIES = {
    "USA": ["New York", "Los Angeles", "Florida", "Chicago", "Miami", "San Francisco"],
    "Germany": ["Berlin", "Munich", "Frankfurt", "Hamburg", "Cologne"],
    "Australia": ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
    "Austria": ["Vienna", "Salzburg", "Graz", "Innsbruck", "Linz"],
    "Andorra": ["Andorra la Vella", "Escaldes-Engordany", "Encamp"],
    "Azerbaijan": ["Baku", "Ganja", "Sumqayit", "Shusha", "Mingachevir"],
    "Morocco": ["Casablanca", "Rabat", "Fez", "Marrakech", "Tangier"],
    "UAE": ["Dubai", "Abu Dhabi", "Sharjah", "Al Ain", "Ajman"],
    "UK": ["London", "Manchester", "Birmingham", "Edinburgh", "Liverpool"],
    "Belgium": ["Brussels", "Antwerp", "Ghent", "Bruges", "Liege"],
    "Bulgaria": ["Sofia", "Plovdiv", "Varna", "Burgas", "Ruse"],
    "Brazil": ["Sao Paulo", "Rio de Janeiro", "Brasilia", "Salvador", "Fortaleza"],
    "South_Africa": ["Cape Town", "Johannesburg", "Durban", "Pretoria", "Port Elizabeth"],
    "South_Korea": ["Seoul", "Busan", "Incheon", "Daegu", "Gwangju"],
    "Denmark": ["Copenhagen", "Aarhus", "Odense", "Aalborg", "Frederiksberg"],
    "Estonia": ["Tallinn", "Tartu", "Narva", "Parnu", "Kohtla-Jarve"],
    "Finland": ["Helsinki", "Espoo", "Tampere", "Vantaa", "Oulu"],
    "France": ["Paris", "Marseille", "Lyon", "Toulouse", "Nice"],
    "Georgia": ["Tbilisi", "Batumi", "Kutaisi", "Rustavi", "Gori"],
    "India": ["New Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai"],
    "Croatia": ["Zagreb", "Split", "Rijeka", "Osijek", "Zadar"],
    "Indonesia": ["Jakarta", "Surabaya", "Bandung", "Medan", "Bali"],
    "Iraq": ["Baghdad", "Basra", "Mosul", "Erbil", "Kirkuk"],
    "Ireland": ["Dublin", "Cork", "Limerick", "Galway", "Waterford"],
    "Iceland": ["Reykjavik", "Kopavogur", "Hafnarfjordur", "Akureyri", "Keflavik"],
    "Spain": ["Madrid", "Barcelona", "Valencia", "Seville", "Malaga"],
    "Israel": ["Jerusalem", "Tel Aviv", "Haifa", "Rishon LeZion", "Petah Tikva"],
    "Sweden": ["Stockholm", "Gothenburg", "Malmo", "Uppsala", "Vasteras"],
    "Switzerland": ["Zurich", "Geneva", "Basel", "Lausanne", "Bern"],
    "Italy": ["Rome", "Milan", "Naples", "Turin", "Florence"],
    "Cyprus": ["Nicosia", "Limassol", "Larnaca", "Paphos", "Famagusta"],
    "Canada": ["Toronto", "Vancouver", "Montreal", "Ottawa", "Calgary"],
    "Colombia": ["Bogota", "Medellin", "Cali", "Barranquilla", "Cartagena"],
    "Lithuania": ["Vilnius", "Kaunas", "Klaipeda", "Siauliai", "Panevezys"],
    "Latvia": ["Riga", "Daugavpils", "Liepaja", "Jelgava", "Jurmala"],
    "Hungary": ["Budapest", "Debrecen", "Miskolc", "Szeged", "Pecs"],
    "Malaysia": ["Kuala Lumpur", "Penang", "Johor Bahru", "Melaka", "Ipoh"],
    "Mexico": ["Mexico City", "Monterrey", "Guadalajara", "Puebla", "Tijuana"],
    "Egypt": ["Cairo", "Alexandria", "Giza", "Sharm el-Sheikh", "Luxor"],
    "Netherlands": ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven"],
    "Norway": ["Oslo", "Bergen", "Trondheim", "Stavanger", "Sandnes"],
    "Poland": ["Warsaw", "Krakow", "Lodz", "Wroclaw", "Poznan"],
    "Portugal": ["Lisbon", "Porto", "Amadora", "Braga", "Coimbra"],
    "Romania": ["Bucharest", "Cluj-Napoca", "Timisoara", "Iasi", "Constanta"],
    "Slovakia": ["Bratislava", "Kosice", "Presov", "Zilina", "Nitra"],
    "Slovenia": ["Ljubljana", "Maribor", "Celje", "Kranj", "Koper"],
    "Thailand": ["Bangkok", "Nonthaburi", "Pattaya", "Phuket", "Chiang Mai"],
    "Turkey": ["Istanbul", "Ankara", "Izmir", "Antalya", "Bursa"],
    "Vietnam": ["Ho Chi Minh City", "Hanoi", "Da Nang", "Hai Phong", "Nha Trang"],
    "Japan": ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Sapporo"],
    "Greece": ["Athens", "Thessaloniki", "Patras", "Heraklion", "Larissa"],
    "Czech_Republic": ["Prague", "Brno", "Ostrava", "Plzen", "Liberec"],
    "China": ["Beijing", "Shanghai", "Shenzhen", "Guangzhou", "Chengdu"],
}

PROPERTY_CATEGORIES = ["Villa", "Apartman", "Penthouse", "Bag evi", "Dəniz kenari", "Hovuzlu villa"]
VEHICLE_CATEGORIES = ["Elektrikli avtomobil", "Off-road", "SUV", "Idman avtomobil", "Luks avtomobil", "Hibrid"]

PROPERTY_TITLES = [
    "Luks {} şəhər mərkəzində", "Dəniz mənzərəli {} ", "Müasir {} geniş həyətli",
    "{} yeni tikili", "VIP {} hovuzlu", "{} təmirli", "{} baxımlı bağça ilə",
]

VEHICLE_TITLES = [
    "{} mükəmməl vəziyyətdə", "{} az yürüşlü", "{} zəmanətli",
    "{} təmiz salonlu", "{} yeni kuzovlu",
]

PROPERTY_IMG_URLS = [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    "https://images.unsplash.com/photo-1600566753086-00f18f6b1252?w=800",
    "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800",
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
    "https://images.unsplash.com/photo-1600586034017-0e5f0d66c8e6?w=800",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
]

VEHICLE_IMG_URLS = [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    "https://images.unsplash.com/photo-1503377103554-8746703c0c87?w=800",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
    "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
    "https://images.unsplash.com/photo-1567818735868-e71b99932e29?w=800",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
]

STATUS_CHOICES = ["satilir", "kiraye"]


class Command(BaseCommand):
    help = "Her olke ucun 2-3 property ve vehicle seed data elave edir"

    def add_arguments(self, parser):
        parser.add_argument(
            '--force',
            action='store_true',
            help='Sil ve yeniden seed et',
        )

    def handle(self, *args, **options):
        force = options.get('force', False)
        if force:
            Property.objects.all().delete()
            Vehicle.objects.all().delete()
            self.stdout.write("Movcud property ve vehicle datalari silindi.")
        elif Property.objects.exists() or Vehicle.objects.exists():
            self.stdout.write("Data artiq movcuddur. Silmek ucun --force istifade edin.")
            return

        admin = User.objects.filter(is_superuser=True).first()

        total_props = 0
        total_vehs = 0

        for country, cities in COUNTRIES.items():
            for _ in range(random.randint(2, 3)):
                city = random.choice(cities)
                cat = random.choice(PROPERTY_CATEGORIES)
                title = random.choice(PROPERTY_TITLES).format(cat)
                status = random.choice(STATUS_CHOICES)

                Property.objects.create(
                    title=title,
                    category=cat,
                    status=status,
                    city=city,
                    country=country,
                    price=random.randint(50000, 2500000),
                    beds=random.randint(1, 6),
                    baths=random.randint(1, 5),
                    area=random.randint(60, 500),
                    rating=round(random.uniform(3.5, 5.0), 1),
                    img=random.choice(PROPERTY_IMG_URLS),
                    is_sold=False,
                    user=admin,
                )
                total_props += 1

        for country, cities in COUNTRIES.items():
            for _ in range(random.randint(2, 3)):
                city = random.choice(cities)
                cat = random.choice(VEHICLE_CATEGORIES)
                title = random.choice(VEHICLE_TITLES).format(cat)
                status = random.choice(STATUS_CHOICES)

                Vehicle.objects.create(
                    title=title,
                    category=cat,
                    status=status,
                    country=country,
                    city=city,
                    price=random.randint(15000, 500000),
                    battery=random.choice([None, 40, 60, 75, 85, 100]),
                    range_km=random.choice([None, 200, 300, 400, 500, 600]),
                    power=random.choice([None, "200kW", "300kW", "400kW", "500kW"]),
                    rating=round(random.uniform(3.5, 5.0), 1),
                    img=random.choice(VEHICLE_IMG_URLS),
                    is_sold=False,
                    user=admin,
                )
                total_vehs += 1

        self.stdout.write(self.style.SUCCESS(f"Seed data yaradildi: {total_props} property, {total_vehs} vehicle"))
