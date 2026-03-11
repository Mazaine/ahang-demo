from app import schemas


def generate_message(payload: schemas.MessageGenerateRequest) -> str:
    return (
        f"Szia {payload.contact_name}! Én vasárnap elmegyek szavazni. "
        f"Azért írok, mert {payload.relation_type}ként fontos vagy nekem, "
        f"és szeretnélek emlékeztetni, hogy te is tervezz erre időt. "
        f"Ha megvan, kérlek szólj te is három embernek {payload.channel} csatornán."
    )
