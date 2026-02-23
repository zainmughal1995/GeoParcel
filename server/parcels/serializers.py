from rest_framework_gis.serializers import GeoFeatureModelSerializer
from .models import Parcel


class ParcelSerializer(GeoFeatureModelSerializer):
    class Meta:
        model = Parcel
        geo_field = "geometry"
        fields = ("id", "name", "created_at")