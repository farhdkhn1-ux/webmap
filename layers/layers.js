var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_titik_1 = new ol.format.GeoJSON();
var features_titik_1 = format_titik_1.readFeatures(json_titik_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_titik_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_titik_1.addFeatures(features_titik_1);
var lyr_titik_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_titik_1, 
                style: style_titik_1,
                popuplayertitle: 'titik',
                interactive: true,
                title: '<img src="styles/legend/titik_1.png" /> titik'
            });
var format_gariss_2 = new ol.format.GeoJSON();
var features_gariss_2 = format_gariss_2.readFeatures(json_gariss_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gariss_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gariss_2.addFeatures(features_gariss_2);
var lyr_gariss_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gariss_2, 
                style: style_gariss_2,
                popuplayertitle: 'gariss',
                interactive: true,
                title: '<img src="styles/legend/gariss_2.png" /> gariss'
            });
var format_kaki_3 = new ol.format.GeoJSON();
var features_kaki_3 = format_kaki_3.readFeatures(json_kaki_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kaki_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kaki_3.addFeatures(features_kaki_3);
var lyr_kaki_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kaki_3, 
                style: style_kaki_3,
                popuplayertitle: 'kaki',
                interactive: true,
                title: '<img src="styles/legend/kaki_3.png" /> kaki'
            });
var format_luasan_4 = new ol.format.GeoJSON();
var features_luasan_4 = format_luasan_4.readFeatures(json_luasan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_luasan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_luasan_4.addFeatures(features_luasan_4);
var lyr_luasan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_luasan_4, 
                style: style_luasan_4,
                popuplayertitle: 'luasan',
                interactive: true,
    title: 'luasan<br />\
    <img src="styles/legend/luasan_4_0.png" /> Barak<br />\
    <img src="styles/legend/luasan_4_1.png" /> Barak Lama<br />\
    <img src="styles/legend/luasan_4_2.png" /> Ged J<br />\
    <img src="styles/legend/luasan_4_3.png" /> Ged K<br />\
    <img src="styles/legend/luasan_4_4.png" /> Ged L<br />\
    <img src="styles/legend/luasan_4_5.png" /> Ged N<br />\
    <img src="styles/legend/luasan_4_6.png" /> Ged P<br />\
    <img src="styles/legend/luasan_4_7.png" /> Ged Q<br />\
    <img src="styles/legend/luasan_4_8.png" /> Ged T<br />\
    <img src="styles/legend/luasan_4_9.png" /> Ged U<br />\
    <img src="styles/legend/luasan_4_10.png" /> Ged X<br />\
    <img src="styles/legend/luasan_4_11.png" /> Gedung AB<br />\
    <img src="styles/legend/luasan_4_12.png" /> Gedung AC<br />\
    <img src="styles/legend/luasan_4_13.png" /> Gedung B<br />\
    <img src="styles/legend/luasan_4_14.png" /> Gedung C<br />\
    <img src="styles/legend/luasan_4_15.png" /> Gedung E<br />\
    <img src="styles/legend/luasan_4_16.png" /> Gedung F<br />\
    <img src="styles/legend/luasan_4_17.png" /> Gedung G<br />\
    <img src="styles/legend/luasan_4_18.png" /> Gedung PKM<br />\
    <img src="styles/legend/luasan_4_19.png" /> Gedung S<br />\
    <img src="styles/legend/luasan_4_20.png" /> Gedung SBSN<br />\
    <img src="styles/legend/luasan_4_21.png" /> Koperasi<br />\
    <img src="styles/legend/luasan_4_22.png" /> Lapangan Basket<br />\
    <img src="styles/legend/luasan_4_23.png" /> Masjid<br />\
    <img src="styles/legend/luasan_4_24.png" /> Parkiran<br />\
    <img src="styles/legend/luasan_4_25.png" /> Pos Satpam<br />\
    <img src="styles/legend/luasan_4_26.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_titik_1.setVisible(true);lyr_gariss_2.setVisible(true);lyr_kaki_3.setVisible(true);lyr_luasan_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_titik_1,lyr_gariss_2,lyr_kaki_3,lyr_luasan_4];
lyr_titik_1.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'x': 'x', 'y': 'y', });
lyr_gariss_2.set('fieldAliases', {'id': 'id', 'panjang': 'panjang', });
lyr_kaki_3.set('fieldAliases', {'id': 'id', 'panjang': 'panjang', });
lyr_luasan_4.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Luas': 'Luas', });
lyr_titik_1.set('fieldImages', {'id': '', 'Nama': '', 'x': '', 'y': '', });
lyr_gariss_2.set('fieldImages', {'id': 'TextEdit', 'panjang': '', });
lyr_kaki_3.set('fieldImages', {'id': 'TextEdit', 'panjang': '', });
lyr_luasan_4.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Luas': 'TextEdit', });
lyr_titik_1.set('fieldLabels', {'id': 'inline label - always visible', 'Nama': 'inline label - always visible', 'x': 'inline label - always visible', 'y': 'no label', });
lyr_gariss_2.set('fieldLabels', {'id': 'hidden field', 'panjang': 'header label - visible with data', });
lyr_kaki_3.set('fieldLabels', {'id': 'inline label - visible with data', 'panjang': 'header label - always visible', });
lyr_luasan_4.set('fieldLabels', {'id': 'inline label - visible with data', 'Nama': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_luasan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});