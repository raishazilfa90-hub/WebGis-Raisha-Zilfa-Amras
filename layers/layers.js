var wms_layers = [];

var format_tutupanlahan_0 = new ol.format.GeoJSON();
var features_tutupanlahan_0 = format_tutupanlahan_0.readFeatures(json_tutupanlahan_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupanlahan_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupanlahan_0.addFeatures(features_tutupanlahan_0);
var lyr_tutupanlahan_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupanlahan_0, 
                style: style_tutupanlahan_0,
                popuplayertitle: 'tutupan lahan',
                interactive: true,
                title: '<img src="styles/legend/tutupanlahan_0.png" /> tutupan lahan'
            });

lyr_tutupanlahan_0.setVisible(true);
var layersList = [lyr_tutupanlahan_0];
lyr_tutupanlahan_0.set('fieldAliases', {'id': 'id', 'jenis tutu': 'jenis tutu', 'nilai cp': 'nilai cp', });
lyr_tutupanlahan_0.set('fieldImages', {'id': '', 'jenis tutu': '', 'nilai cp': '', });
lyr_tutupanlahan_0.set('fieldLabels', {'id': 'no label', 'jenis tutu': 'inline label - always visible', 'nilai cp': 'no label', });
lyr_tutupanlahan_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});