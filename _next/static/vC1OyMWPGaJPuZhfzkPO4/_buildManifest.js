self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/obrafacil-maqueta/placas-decorativas-:city",
        "destination": "/obrafacil-maqueta/ciudad/:city"
      },
      {
        "source": "/obrafacil-maqueta/placas-imitacion-marmol",
        "destination": "/obrafacil-maqueta/material/placas-imitacion-marmol"
      },
      {
        "source": "/obrafacil-maqueta/placas-imitacion-piedra",
        "destination": "/obrafacil-maqueta/material/placas-imitacion-piedra"
      },
      {
        "source": "/obrafacil-maqueta/placas-3d",
        "destination": "/obrafacil-maqueta/material/placas-3d"
      },
      {
        "source": "/obrafacil-maqueta/espejos-decorativos",
        "destination": "/obrafacil-maqueta/material/espejos-decorativos"
      }
    ],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()